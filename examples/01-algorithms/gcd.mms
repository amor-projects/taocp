% Algorithm E (Euclid's algorithm) in MMIX.
% In:  m in $0 and n in $1, both positive.   Out: gcd(m,n) in $1.
m       IS    $0
n       IS    $1
r       IS    $2
        LOC   #100
Main    SETL  m,1071        % the input: m = 1071
        SETL  n,462         %            n = 462
E1      DIV   r,m,n         % r <- m div n, and rR gets the remainder
        GET   r,rR          % r <- m mod n
E2      BZ    r,Done        % if r = 0, we are finished
E3      SET   m,n           % m <- n
        SET   n,r           % n <- r
        JMP   E1            % back to step E1
Done    TRAP  0,Halt,0      % n now holds the answer
