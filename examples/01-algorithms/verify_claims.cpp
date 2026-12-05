// Checks the numerical claims made in the exercises of installment 1.
#include <cmath>
#include <cstdint>
#include <format>
#include <iostream>
#include <numeric>
#include <utility>

using u64 = std::uint64_t;

// How many times step E1 of Algorithm E runs on the input (m, n).
constexpr int e1_count(u64 m, u64 n) {
    int count = 0;
    for (;;) {
        ++count;
        const u64 r = m % n;
        if (r == 0) return count;
        m = n;
        n = r;
    }
}

// Exercise 9: replace the division by repeated subtraction.
constexpr u64 subtractions(u64 m, u64 n) {
    u64 count = 0;
    while (m != n) {
        if (m > n) m -= n; else n -= m;
        ++count;
    }
    return count;
}

int main() {
    // Exercise 11: E1 runs fewer than 2*log2(n) + 2 times, for every m.
    bool bound_holds = true;
    for (u64 n = 1; n <= 3000; ++n) {
        const double limit = 2 * std::log2(static_cast<double>(n)) + 2;
        for (u64 m = 1; m <= 3000; ++m) {
            if (!(e1_count(m, n) < limit)) bound_holds = false;
        }
    }
    std::cout << std::format("bound holds for 1 <= m, n <= 3000: {}\n",
                             bound_holds);

    // Exercise 10: two consecutive Fibonacci numbers.
    std::cout << std::format("E1 runs on (832040, 514229): {}\n",
                             e1_count(832040, 514229));

    // Exercise 9: subtraction versus division.
    const std::pair<u64, u64> inputs[] = {
        {1071, 462}, {1000000, 1}, {832040, 514229}};
    for (const auto& [m, n] : inputs) {
        std::cout << std::format(
            "({}, {}): subtractions = {}, E1 runs = {}, gcd = {}\n",
            m, n, subtractions(m, n), e1_count(m, n), std::gcd(m, n));
    }

    // Other numbers quoted in the text.
    std::cout << std::format("E1 runs on (91, 35) = {}, on (35, 91) = {}\n",
                             e1_count(91, 35), e1_count(35, 91));
    std::cout << std::format("gcd(91, 35) = {}\n", std::gcd(91, 35));
    std::cout << std::format("1071/462 in lowest terms: {}/{}\n",
                             1071 / std::gcd(1071, 462),
                             462 / std::gcd(1071, 462));
    std::cout << std::format("gcd(84, 126, 210) = {}\n",
                             std::gcd(std::gcd(84, 126), 210));
}
