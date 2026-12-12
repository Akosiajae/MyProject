
       IDENTIFICATION DIVISION.
       PROGRAM-ID. PHARMACY-SHOP.

       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01 PRODUCT-CHOICE PIC 99 VALUE ZERO.
       01 ITEM-NAME PIC X(30) VALUE SPACES.
       01 UNIT-PRICE-CENTS PIC 9(5) VALUE ZERO.
       01 STOCK-AVAILABLE PIC 999 VALUE ZERO.
       01 ORDER-QUANTITY PIC 999 VALUE ZERO.
       01 ORDER-TOTAL-CENTS PIC 9(8) VALUE ZERO.
       01 STOCK-LEFT PIC 999 VALUE ZERO.

       *> EACH PRODUCT HAS ITS OWN INDEPENDENT STOCK.
       01 BIOGESIC-STOCK PIC 999 VALUE 50.
       01 BIOFLU-STOCK PIC 999 VALUE 40.
       01 NEOZEP-STOCK PIC 999 VALUE 35.
       01 DECOLGEN-STOCK PIC 999 VALUE 35.
       01 ALAXAN-STOCK PIC 999 VALUE 30.
       01 PONSTAN-STOCK PIC 999 VALUE 20.
       01 GARDAN-STOCK PIC 999 VALUE 20.
       01 DIATABS-STOCK PIC 999 VALUE 30.
       01 CETIRIZINE-STOCK PIC 999 VALUE 40.
       01 LORATADINE-STOCK PIC 999 VALUE 40.
       01 SYMDEX-STOCK PIC 999 VALUE 30.
       01 SARIDON-STOCK PIC 999 VALUE 25.
       01 ASCOF-SYRUP-STOCK PIC 999 VALUE 15.
       01 SOLMUX-SYRUP-STOCK PIC 999 VALUE 15.
       01 LAGUNDI-SYRUP-STOCK PIC 999 VALUE 15.
       01 AMBROXOL-SYRUP-STOCK PIC 999 VALUE 15.
       01 PARACETAMOL-SYRUP-STOCK PIC 999 VALUE 15.
       01 CETIRIZINE-SYRUP-STOCK PIC 999 VALUE 15.

       01 DISPLAY-QUANTITY PIC Z(2)9.
       01 DISPLAY-STOCK PIC Z(2)9.
       01 DISPLAY-STOCK-1 PIC Z(2)9.
       01 DISPLAY-STOCK-2 PIC Z(2)9.
       01 DISPLAY-STOCK-3 PIC Z(2)9.
       01 DISPLAY-STOCK-4 PIC Z(2)9.
       01 DISPLAY-STOCK-5 PIC Z(2)9.
       01 DISPLAY-STOCK-6 PIC Z(2)9.
       01 DISPLAY-STOCK-7 PIC Z(2)9.
       01 DISPLAY-STOCK-8 PIC Z(2)9.
       01 DISPLAY-STOCK-9 PIC Z(2)9.
       01 DISPLAY-STOCK-10 PIC Z(2)9.
       01 DISPLAY-STOCK-11 PIC Z(2)9.
       01 DISPLAY-STOCK-12 PIC Z(2)9.
       01 DISPLAY-STOCK-13 PIC Z(2)9.
       01 DISPLAY-STOCK-14 PIC Z(2)9.
       01 DISPLAY-STOCK-15 PIC Z(2)9.
       01 DISPLAY-STOCK-16 PIC Z(2)9.
       01 DISPLAY-STOCK-17 PIC Z(2)9.
       01 DISPLAY-STOCK-18 PIC Z(2)9.
       01 DISPLAY-PRICE PIC Z(5)9.99.
       01 SHOP-ACTIVE PIC X VALUE "Y".

       PROCEDURE DIVISION.
           PERFORM UNTIL SHOP-ACTIVE = "N"
               MOVE BIOGESIC-STOCK TO DISPLAY-STOCK
               MOVE BIOFLU-STOCK TO DISPLAY-STOCK-1
               MOVE NEOZEP-STOCK TO DISPLAY-STOCK-2
               MOVE DECOLGEN-STOCK TO DISPLAY-STOCK-3
               MOVE ALAXAN-STOCK TO DISPLAY-STOCK-4
               MOVE PONSTAN-STOCK TO DISPLAY-STOCK-5
               MOVE GARDAN-STOCK TO DISPLAY-STOCK-6
               MOVE DIATABS-STOCK TO DISPLAY-STOCK-7
               MOVE CETIRIZINE-STOCK TO DISPLAY-STOCK-8
               MOVE LORATADINE-STOCK TO DISPLAY-STOCK-9
               MOVE SYMDEX-STOCK TO DISPLAY-STOCK-10
               MOVE SARIDON-STOCK TO DISPLAY-STOCK-11
               MOVE ASCOF-SYRUP-STOCK TO DISPLAY-STOCK-12
               MOVE SOLMUX-SYRUP-STOCK TO DISPLAY-STOCK-13
               MOVE LAGUNDI-SYRUP-STOCK TO DISPLAY-STOCK-14
               MOVE AMBROXOL-SYRUP-STOCK TO DISPLAY-STOCK-15
               MOVE PARACETAMOL-SYRUP-STOCK TO DISPLAY-STOCK-16
               MOVE CETIRIZINE-SYRUP-STOCK TO DISPLAY-STOCK-17

               DISPLAY "===================================="
               DISPLAY "       PILL GOOD PHARMACY           "
               DISPLAY "===================================="
               DISPLAY "TABLETS / CAPSULES (PRICE PER PIECE)"
               DISPLAY "1. BIOGESIC 500MG - P9.00 - STOCK "
                   DISPLAY-STOCK
               DISPLAY "2. BIOFLU - P10.00 - STOCK "
                   DISPLAY-STOCK-1
               DISPLAY "3. NEOZEP - P9.00 - STOCK "
                   DISPLAY-STOCK-2
               DISPLAY "4. DECOLGEN - P9.00 - STOCK "
                   DISPLAY-STOCK-3
               DISPLAY "5. ALAXAN - P10.00 - STOCK "
                   DISPLAY-STOCK-4
               DISPLAY "6. PONSTAN - P15.00 - STOCK "
                   DISPLAY-STOCK-5
               DISPLAY "7. GARDAN - P35.00 - STOCK "
                   DISPLAY-STOCK-6
               DISPLAY "8. DIATABS - P9.00 - STOCK "
                   DISPLAY-STOCK-7
               DISPLAY "9. CETIRIZINE 10MG - P6.00 - STOCK "
                   DISPLAY-STOCK-8
               DISPLAY "10. LORATADINE 10MG - P8.00 - STOCK "
                   DISPLAY-STOCK-9
               DISPLAY "11. SYMDEX - P5.00 - STOCK "
                   DISPLAY-STOCK-10
               DISPLAY "12. SARIDON - P12.00 - STOCK "
                   DISPLAY-STOCK-11

               DISPLAY " "
               DISPLAY "SYRUPS (PRICE PER BOTTLE)"
               DISPLAY "13. ASCOF SYRUP 120ML - P160.00 - STOCK "
                   DISPLAY-STOCK-12
               DISPLAY "14. SOLMUX SYRUP 60ML - P140.00 - STOCK "
                   DISPLAY-STOCK-13
               DISPLAY "15. LAGUNDI SYRUP 120ML - P150.00 - STOCK "
                   DISPLAY-STOCK-14
               DISPLAY "16. AMBROXOL SYRUP 60ML - P90.00 - STOCK "
                   DISPLAY-STOCK-15
               DISPLAY "17. PARACETAMOL SYRUP 60ML - P100.00"
                   " - STOCK " DISPLAY-STOCK-16
               DISPLAY "18. CETIRIZINE SYRUP 60ML - P120.00"
                   " - STOCK " DISPLAY-STOCK-17

               MOVE ZERO TO PRODUCT-CHOICE
               PERFORM UNTIL PRODUCT-CHOICE >= 1
                   AND PRODUCT-CHOICE <= 18
                   DISPLAY "Choose product (1-18): "
                       WITH NO ADVANCING
                   ACCEPT PRODUCT-CHOICE
                   IF PRODUCT-CHOICE < 1 OR PRODUCT-CHOICE > 18
                       DISPLAY "Invalid choice. Enter 1 to 18."
                   END-IF
               END-PERFORM

               EVALUATE PRODUCT-CHOICE
                   WHEN 1
                       MOVE "BIOGESIC 500MG" TO ITEM-NAME
                       MOVE 900 TO UNIT-PRICE-CENTS
                       MOVE BIOGESIC-STOCK TO STOCK-AVAILABLE
                   WHEN 2
                       MOVE "BIOFLU" TO ITEM-NAME
                       MOVE 1000 TO UNIT-PRICE-CENTS
                       MOVE BIOFLU-STOCK TO STOCK-AVAILABLE
                   WHEN 3
                       MOVE "NEOZEP" TO ITEM-NAME
                       MOVE 900 TO UNIT-PRICE-CENTS
                       MOVE NEOZEP-STOCK TO STOCK-AVAILABLE
                   WHEN 4
                       MOVE "DECOLGEN" TO ITEM-NAME
                       MOVE 900 TO UNIT-PRICE-CENTS
                       MOVE DECOLGEN-STOCK TO STOCK-AVAILABLE
                   WHEN 5
                       MOVE "ALAXAN" TO ITEM-NAME
                       MOVE 1000 TO UNIT-PRICE-CENTS
                       MOVE ALAXAN-STOCK TO STOCK-AVAILABLE
                   WHEN 6
                       MOVE "PONSTAN" TO ITEM-NAME
                       MOVE 1500 TO UNIT-PRICE-CENTS
                       MOVE PONSTAN-STOCK TO STOCK-AVAILABLE
                   WHEN 7
                       MOVE "GARDAN" TO ITEM-NAME
                       MOVE 3500 TO UNIT-PRICE-CENTS
                       MOVE GARDAN-STOCK TO STOCK-AVAILABLE
                   WHEN 8
                       MOVE "DIATABS" TO ITEM-NAME
                       MOVE 900 TO UNIT-PRICE-CENTS
                       MOVE DIATABS-STOCK TO STOCK-AVAILABLE
                   WHEN 9
                       MOVE "CETIRIZINE 10MG" TO ITEM-NAME
                       MOVE 600 TO UNIT-PRICE-CENTS
                       MOVE CETIRIZINE-STOCK TO STOCK-AVAILABLE
                   WHEN 10
                       MOVE "LORATADINE 10MG" TO ITEM-NAME
                       MOVE 800 TO UNIT-PRICE-CENTS
                       MOVE LORATADINE-STOCK TO STOCK-AVAILABLE
                   WHEN 11
                       MOVE "SYMDEX" TO ITEM-NAME
                       MOVE 500 TO UNIT-PRICE-CENTS
                       MOVE SYMDEX-STOCK TO STOCK-AVAILABLE
                   WHEN 12
                       MOVE "SARIDON" TO ITEM-NAME
                       MOVE 1200 TO UNIT-PRICE-CENTS
                       MOVE SARIDON-STOCK TO STOCK-AVAILABLE
                   WHEN 13
                       MOVE "ASCOF SYRUP 120ML" TO ITEM-NAME
                       MOVE 16000 TO UNIT-PRICE-CENTS
                       MOVE ASCOF-SYRUP-STOCK TO STOCK-AVAILABLE
                   WHEN 14
                       MOVE "SOLMUX SYRUP 60ML" TO ITEM-NAME
                       MOVE 14000 TO UNIT-PRICE-CENTS
                       MOVE SOLMUX-SYRUP-STOCK TO STOCK-AVAILABLE
                   WHEN 15
                       MOVE "LAGUNDI SYRUP 120ML" TO ITEM-NAME
                       MOVE 15000 TO UNIT-PRICE-CENTS
                       MOVE LAGUNDI-SYRUP-STOCK TO STOCK-AVAILABLE
                   WHEN 16
                       MOVE "AMBROXOL SYRUP 60ML" TO ITEM-NAME
                       MOVE 9000 TO UNIT-PRICE-CENTS
                       MOVE AMBROXOL-SYRUP-STOCK TO STOCK-AVAILABLE
                   WHEN 17
                       MOVE "PARACETAMOL SYRUP 60ML" TO ITEM-NAME
                       MOVE 10000 TO UNIT-PRICE-CENTS
                       MOVE PARACETAMOL-SYRUP-STOCK TO STOCK-AVAILABLE
                   WHEN 18
                       MOVE "CETIRIZINE SYRUP 60ML" TO ITEM-NAME
                       MOVE 12000 TO UNIT-PRICE-CENTS
                       MOVE CETIRIZINE-SYRUP-STOCK TO STOCK-AVAILABLE
               END-EVALUATE

               IF STOCK-AVAILABLE = ZERO
                   DISPLAY "SOLD OUT. Choose another product."
               ELSE
                   MOVE ZERO TO ORDER-QUANTITY
                   PERFORM UNTIL ORDER-QUANTITY > ZERO
                       AND ORDER-QUANTITY <= STOCK-AVAILABLE
                       DISPLAY "Quantity (max " STOCK-AVAILABLE
                           "): " WITH NO ADVANCING
                       ACCEPT ORDER-QUANTITY
                       IF ORDER-QUANTITY = ZERO
                           DISPLAY "Enter quantity greater than zero."
                       ELSE
                           IF ORDER-QUANTITY > STOCK-AVAILABLE
                               DISPLAY "Not enough stock. Try again."
                           END-IF
                       END-IF
                   END-PERFORM

                   COMPUTE ORDER-TOTAL-CENTS =
                       ORDER-QUANTITY * UNIT-PRICE-CENTS
                   COMPUTE STOCK-LEFT =
                       STOCK-AVAILABLE - ORDER-QUANTITY

                   EVALUATE PRODUCT-CHOICE
                       WHEN 1 MOVE STOCK-LEFT TO BIOGESIC-STOCK
                       WHEN 2 MOVE STOCK-LEFT TO BIOFLU-STOCK
                       WHEN 3 MOVE STOCK-LEFT TO NEOZEP-STOCK
                       WHEN 4 MOVE STOCK-LEFT TO DECOLGEN-STOCK
                       WHEN 5 MOVE STOCK-LEFT TO ALAXAN-STOCK
                       WHEN 6 MOVE STOCK-LEFT TO PONSTAN-STOCK
                       WHEN 7 MOVE STOCK-LEFT TO GARDAN-STOCK
                       WHEN 8 MOVE STOCK-LEFT TO DIATABS-STOCK
                       WHEN 9 MOVE STOCK-LEFT TO CETIRIZINE-STOCK
                       WHEN 10 MOVE STOCK-LEFT TO LORATADINE-STOCK
                       WHEN 11 MOVE STOCK-LEFT TO SYMDEX-STOCK
                       WHEN 12 MOVE STOCK-LEFT TO SARIDON-STOCK
                       WHEN 13 MOVE STOCK-LEFT TO ASCOF-SYRUP-STOCK
                       WHEN 14 MOVE STOCK-LEFT TO SOLMUX-SYRUP-STOCK
                       WHEN 15 MOVE STOCK-LEFT TO LAGUNDI-SYRUP-STOCK
                       WHEN 16 MOVE STOCK-LEFT TO AMBROXOL-SYRUP-STOCK
                       WHEN 17
                           MOVE STOCK-LEFT TO PARACETAMOL-SYRUP-STOCK
                       WHEN 18
                           MOVE STOCK-LEFT TO CETIRIZINE-SYRUP-STOCK
                   END-EVALUATE

                   MOVE ORDER-QUANTITY TO DISPLAY-QUANTITY
                   COMPUTE DISPLAY-PRICE =
                       ORDER-TOTAL-CENTS / 100
                   MOVE STOCK-LEFT TO DISPLAY-STOCK
                   DISPLAY " "
                   DISPLAY "---------- ORDER SUMMARY ----------"
                   DISPLAY "ORDER ACCEPTED: " ITEM-NAME
                   DISPLAY "QUANTITY: " DISPLAY-QUANTITY
                   DISPLAY "UNIT PRICE (CENTAVOS): "
                       UNIT-PRICE-CENTS
                   DISPLAY "TOTAL (PESOS): P" DISPLAY-PRICE
                   DISPLAY "REMAINING STOCK: " DISPLAY-STOCK
                   DISPLAY "-----------------------------------"
               END-IF

               DISPLAY "Shop again? (Y/N): " WITH NO ADVANCING
               ACCEPT SHOP-ACTIVE
               IF SHOP-ACTIVE NOT = "N"
                   MOVE "Y" TO SHOP-ACTIVE
               END-IF
           END-PERFORM

           DISPLAY "Thank you for visiting our pharmacy."
           STOP RUN.
