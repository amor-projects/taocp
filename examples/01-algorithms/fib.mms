% Algorithm E on two consecutive Fibonacci numbers (832040 and 514229).
m       IS    $0
n       IS    $1
r       IS    $2
        LOC   #100
Main    SETL  m,45608       % 832040 = 12 * 65536 + 45608
        INCML m,12
        SETL  n,55477       % 514229 = 7 * 65536 + 55477
        INCML n,7
E1      DIV   r,m,n
        GET   r,rR
E2      BZ    r,Done
E3      SET   m,n
        SET   n,r
        JMP   E1
Done    TRAP  0,Halt,0
