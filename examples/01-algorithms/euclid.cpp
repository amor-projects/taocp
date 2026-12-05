#include <cstdint>
#include <format>
#include <iostream>
#include <numeric>

// Algorithm E, one C++ statement per step.
// Precondition: m >= 1 and n >= 1.
[[nodiscard]] constexpr std::uint64_t
euclid(std::uint64_t m, std::uint64_t n) noexcept {
    for (;;) {
        const std::uint64_t r = m % n;  // E1. Find remainder.
        if (r == 0) return n;           // E2. Zero? n is the answer.
        m = n;                          // E3. Reduce:
        n = r;                          //     m <- n, n <- r, repeat.
    }
}

static_assert(euclid(1071, 462) == 21);
static_assert(euclid(35, 91) == 7);  // m < n works: pass 1 swaps them

int main() {
    const auto g = euclid(1071, 462);
    const bool same = std::gcd(1071, 462) == g;
    std::cout << std::format("gcd(1071, 462) = {}\n", g);
    std::cout << std::format("std::gcd agrees: {}\n", same);
}
