#include <cstddef>
#include <format>
#include <iostream>
#include <string>
#include <vector>

// Equation (3) of the book as code. The state is (sigma, j): a string
// and a rule number j.
// Rule j: if theta occurs in sigma, replace its leftmost occurrence by
//         phi and go to rule b; otherwise go to rule a.
// Reaching j = N (one past the last rule) means: stop.
struct Rule {
    std::string theta;
    std::string phi;
    std::size_t a;
    std::size_t b;
};

void run(std::string sigma, const std::vector<Rule>& rules) {
    std::size_t j = 0;
    std::cout << std::format("({}, {})\n", sigma, j);
    while (j < rules.size()) {
        const Rule& rule = rules[j];
        // The leftmost occurrence has the shortest prefix alpha.
        const std::size_t at = sigma.find(rule.theta);
        if (at == std::string::npos) {
            j = rule.a;
        } else {
            sigma.replace(at, rule.theta.size(), rule.phi);
            j = rule.b;
        }
        std::cout << std::format("({}, {})\n", sigma, j);
    }
}

int main() {
    // One rule: swap "ba" into "ab" and repeat; when no "ba" is left, stop.
    // The effect is to sort a string of a's and b's.
    run("bbaba", {Rule{"ba", "ab", 1, 0}});
}
