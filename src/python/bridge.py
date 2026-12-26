"""Record a portable subset of QuantumCircuit for statevector evaluation."""

import contextlib
import io
import json
import math
import sys
import traceback
import types
from numbers import Real

spec, limits, widths = json.loads(globals()["config"])


class Message(str):
    """Keep platform diagnostics translatable in saved submissions."""

    def __new__(cls, zh, en):
        value = super().__new__(cls, zh if globals().get("language") == "zh" else en)
        value.localized = {"zh": zh, "en": en}
        return value


class OutputLimitError(ValueError):
    pass


class Output(io.StringIO):
    def write(self, value):
        if self.tell() + len(value) > 8192:
            raise OutputLimitError(
                Message("输出超出 8192 字符。", "Output exceeds 8192 characters.")
            )
        return super().write(value)


class QuantumCircuit:
    def __init__(self, num_qubits, *, name=None):
        if type(num_qubits) is not int or not 1 <= num_qubits <= limits["qubits"]:
            raise ValueError(
                Message(
                    f"量子比特数须为 1 至 {limits['qubits']}。",
                    f"Expected 1 to {limits['qubits']} qubits.",
                )
            )
        self.num_qubits = num_qubits
        self.name = name
        self.qubits = list(range(num_qubits))
        self._ops = []

    def size(self):
        return len(self._ops)

    def barrier(self, *qubits):
        # A visual barrier has no effect on the ideal statevector.
        pass

    def __getattr__(self, name):
        if name.startswith("measure"):
            raise AttributeError(
                Message(
                    "请返回测量前的量子电路，评测使用完整量子态。",
                    "Return the circuit before measurement.",
                )
            )
        raise AttributeError(
            Message(
                f"不支持 QuantumCircuit.{name}，请查看编程手册。",
                f"Unsupported QuantumCircuit.{name}. See the guide.",
            )
        )


def gate(name, angles, count, _):
    def append(self, *args):
        if len(args) != angles + count:
            raise TypeError(
                Message(
                    f"{name} 需要 {angles} 个角度和 {count} 个比特索引。",
                    f"{name} expects {angles} angles and {count} qubit indices.",
                )
            )
        params = args[:angles]
        if not all(isinstance(v, Real) and math.isfinite(v) for v in params):
            raise ValueError(
                Message(
                    "旋转角须为有限实数，单位为弧度。",
                    "Angles must be finite real numbers in radians.",
                )
            )
        groups = []
        for wire in args[angles:]:
            group = wire if isinstance(wire, (list, tuple, range)) else [wire]
            if not 1 <= len(group) <= limits["gates"]:
                raise ValueError(
                    Message("无效的比特列表长度。", "Invalid qubit list length.")
                )
            for q in group:
                if type(q) is not int or not 0 <= q < self.num_qubits:
                    raise IndexError(
                        Message(
                            f"比特索引应在 0 至 {self.num_qubits - 1} 之间。",
                            f"Qubit index must be between 0 and {self.num_qubits - 1}.",
                        )
                    )
            groups.append(group)
        length = max(map(len, groups))
        if any(len(group) not in (1, length) for group in groups):
            raise ValueError(
                Message("比特列表长度不匹配。", "Qubit list lengths must match.")
            )
        for i in range(length):
            wires = [group[i % len(group)] for group in groups]
            if len(set(wires)) != len(wires):
                raise ValueError(
                    Message(
                        f"{name} 的控制位与目标位不能重复。",
                        f"{name} requires distinct qubits.",
                    )
                )
            if self.size() >= limits["gates"]:
                raise ValueError(
                    Message(
                        f"电路最多包含 {limits['gates']} 个门。",
                        f"Maximum of {limits['gates']} gates exceeded.",
                    )
                )
            self._ops.append([name, *params, *wires])

    return append


for key, definition in spec.items():
    setattr(QuantumCircuit, key, gate(key, *definition))

module = types.ModuleType("qiskit")
module.QuantumCircuit = QuantumCircuit
sys.modules["qiskit"] = module
sys.modules["qiskit.circuit"] = module


def execute():
    output = Output()
    result = {}
    try:
        with contextlib.redirect_stdout(output), contextlib.redirect_stderr(output):
            namespace = {"__name__": "__main__"}
            exec(compile(globals()["source"], "solution.py", "exec"), namespace)
            circuits = []
            for n in widths:
                if not callable(namespace.get("solve")):
                    raise TypeError(
                        Message(
                            "请定义函数 solve(n)，返回 QuantumCircuit。",
                            "Define solve(n) returning a QuantumCircuit.",
                        )
                    )
                qc = namespace["solve"](n)
                if not isinstance(qc, QuantumCircuit):
                    raise TypeError(
                        Message(
                            "solve(n) 应返回 QuantumCircuit，检查 return qc。",
                            "Expected a QuantumCircuit. Check return qc.",
                        )
                    )
                if qc.num_qubits != n:
                    raise ValueError(
                        Message(
                            f"solve({n}) 需要返回 {n} 比特电路。",
                            f"solve({n}) must return a circuit with {n} qubits.",
                        )
                    )
                circuits.append({"width": n, "ops": list(qc._ops)})
            result["circuits"] = circuits
    except BaseException as exc:
        frames = traceback.extract_tb(exc.__traceback__)
        lines = [f.lineno for f in frames if f.filename == "solution.py"]
        line = exc.lineno if isinstance(exc, SyntaxError) else (lines or [None])[-1]
        detail = "".join(traceback.format_exception_only(exc))[:2000].strip()
        if len(exc.args) == 1 and isinstance(exc.args[0], Message):
            detail = {
                lang: f"{type(exc).__name__}: {value}"[:2000]
                for lang, value in exc.args[0].localized.items()
            }
        status = "error"
        if isinstance(exc, SyntaxError) and exc.filename == "solution.py":
            status = "compile-error"
        elif isinstance(exc, OutputLimitError):
            status = "output-limit"
        result.update(status=status, error=detail or type(exc).__name__, line=line)
    result["output"] = output.getvalue()
    return json.dumps(result, allow_nan=False)


execute()
