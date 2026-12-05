#include <cmath>
#include <cstdint>
#include <format>
#include <iostream>
#include <numbers>

// How many times does step E1 run for the input (m, n)?
[[nodiscard]] constexpr int
e1_count(std::uint64_t m, std::uint64_t n) noexcept {
    int count = 0;
    for (;;) {
        ++count;  // we are executing E1
        const std::uint64_t r = m % n;
        if (r == 0) return count;
        m = n;
        n = r;
    }
}

// T(n): the average of e1_count(m, n) as m runs over 1, 2, ..., n.
[[nodiscard]] double average_e1(std::uint64_t n) {
    std::uint64_t total = 0;
    for (std::uint64_t m = 1; m <= n; ++m) {
        total += static_cast<std::uint64_t>(e1_count(m, n));
    }
    return static_cast<double>(total) / static_cast<double>(n);
}

int main() {
    constexpr double pi2 = std::numbers::pi * std::numbers::pi;
    const double c = 12.0 * std::numbers::ln2 / pi2;
    std::cout << std::format("12 ln 2 / pi^2 = {:.4f}\n\n", c);
    std::cout << std::format("{:>9} {:>10} {:>12} {:>8}\n",
                             "n", "T(n)", "c*ln(n)", "ratio");
    for (std::uint64_t n = 10; n <= 1'000'000; n *= 10) {
        const double t = average_e1(n);
        const double guess = c * std::log(static_cast<double>(n));
        std::cout << std::format("{:>9} {:>10.4f} {:>12.4f} {:>8.4f}\n",
                                 n, t, guess, t / guess);
    }
}
