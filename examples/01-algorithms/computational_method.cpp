#include <format>
#include <iostream>
#include <string>
#include <variant>

// The states Q of Algorithm E, as in the book's formal version:
//   (m, n)         an input
//   (m, n, r, k)   in the middle of step Ek
//   (n)            an output
struct Input { long m, n; };
struct Mid { long m, n, r; int k; };
struct Output { long n; };
using State = std::variant<Input, Mid, Output>;

template <class... Fs>
struct Overloaded : Fs... { using Fs::operator()...; };

// The computational rule f. Output states are left unchanged
// (Omega is fixed pointwise).
[[nodiscard]] State f(const State& q) {
    return std::visit(Overloaded{
        [](const Input& x) -> State { return Mid{x.m, x.n, 0, 1}; },
        [](const Mid& s) -> State {
            switch (s.k) {
                case 1:  // E1: find the remainder
                    return Mid{s.m, s.n, s.m % s.n, 2};
                case 2:  // E2: is it zero?
                    if (s.r == 0) return Output{s.n};
                    return Mid{s.m, s.n, s.r, 3};
                default:  // E3: reduce
                    return Mid{s.n, s.r, s.r, 1};
            }
        },
        [](const Output& o) -> State { return o; },
    }, q);
}

[[nodiscard]] std::string show(const State& q) {
    return std::visit(Overloaded{
        [](const Input& x) { return std::format("({}, {})", x.m, x.n); },
        [](const Mid& s) {
            return std::format("({}, {}, {}, {})", s.m, s.n, s.r, s.k);
        },
        [](const Output& o) { return std::format("({})", o.n); },
    }, q);
}

int main() {
    State x = Input{6, 4};  // x_0
    for (int k = 0;; ++k) {
        std::cout << std::format("x_{} = {}\n", k, show(x));
        if (std::holds_alternative<Output>(x)) {
            std::cout << std::format("terminated in {} steps\n", k);
            break;
        }
        x = f(x);  // x_{k+1} = f(x_k)
    }
}
