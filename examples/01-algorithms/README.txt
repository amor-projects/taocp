Installment 1: runnable examples
================================

Every program shown in installment 1 lives here, exactly as it appears on the
page (the page is built from these files). The numbers quoted in the text were
produced by running them.

  euclid.cpp               Algorithm E in modern C++ (with compile-time tests)
  gcd.mms                  Algorithm E in MMIX assembly: gcd(1071, 462)
  fib.mms                  The same program on two consecutive Fibonacci numbers
  average_steps.cpp        Computes T(n) from its definition (the experiment)
  computational_method.cpp The formal definition, run on Algorithm E
  rewriting.cpp            The string-rewriting machine (sorts "bbaba")
  verify_claims.cpp        Re-checks the numbers used in the exercises

Run everything:   ./run.sh

C++ needs a compiler with C++23 <format> (g++ 13 or newer, clang with a recent
libc++). Tested with: g++ 13.3, -std=c++23 -Wall -Wextra -pedantic, no warnings.

MMIX needs Knuth's assembler and simulator (MMIXware). The sources are mirrored
on GitHub (theartofcomputerprogramming/mmixware, a mirror of
gitlab.lrz.de/mmix/mmixware). To build them you need a C compiler and CWEB's
"ctangle" (Debian/Ubuntu: apt install cweb), then:

    git clone https://github.com/theartofcomputerprogramming/mmixware
    cd mmixware && make mmixal mmix
    # put the resulting "mmixal" and "mmix" binaries on your PATH

Then by hand:

    mmixal gcd.mms           # assemble: writes gcd.mmo
    mmix -I gcd.mmo          # run; at the prompt type  $1  then  q
    mmix -P gcd.mmo          # run and print an execution profile

Expected for gcd.mms: $1 = 21, and "18 instructions, 0 mems, 201 oops".
Expected for fib.mms: $1 = 1,  and "170 instructions, 0 mems, 1828 oops".
