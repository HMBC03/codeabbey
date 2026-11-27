    CLC
    LDM 0
    XCH R0
    LDM 12
    XCH R2
bucle:
    LD R1
    RAR
    XCH R1
    TCC
    ADD R0
    XCH R0
    ISZ R2 bucle
