       IDENTIFICATION DIVISION.
       PROGRAM-ID. PC-PARTS-SHOP.

       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01 PRODUCT-CHOICE PIC 99 VALUE ZERO.
       01 ITEM-NAME PIC X(35) VALUE SPACES.
       01 UNIT-PRICE-CENTS PIC 9(7) VALUE ZERO.
       01 STOCK-AVAILABLE PIC 999 VALUE ZERO.
       01 ORDER-QUANTITY PIC 999 VALUE ZERO.
       01 ORDER-TOTAL-CENTS PIC 9(10) VALUE ZERO.
       01 STOCK-LEFT PIC 999 VALUE ZERO.

       *> EACH PART HAS ITS OWN INDEPENDENT STOCK.
       01 RYZEN-5600-STOCK PIC 999 VALUE 20.
       01 RYZEN-7800X3D-STOCK PIC 999 VALUE 12.
       01 INTEL-I5-STOCK PIC 999 VALUE 15.
       01 B550M-STOCK PIC 999 VALUE 14.
       01 B650-STOCK PIC 999 VALUE 10.
       01 RTX-4060-STOCK PIC 999 VALUE 10.
       01 RX-7800XT-STOCK PIC 999 VALUE 6.
       01 DDR4-KIT-STOCK PIC 999 VALUE 25.
       01 DDR5-KIT-STOCK PIC 999 VALUE 18.
       01 NVME-SSD-STOCK PIC 999 VALUE 22.
       01 SATA-SSD-STOCK PIC 999 VALUE 16.
       01 PSU-650W-STOCK PIC 999 VALUE 12.
       01 PSU-850W-STOCK PIC 999 VALUE 8.
       01 AIR-COOLER-STOCK PIC 999 VALUE 15.
       01 AIO-COOLER-STOCK PIC 999 VALUE 7.
       01 ATX-CASE-STOCK PIC 999 VALUE 10.
       01 MONITOR-STOCK PIC 999 VALUE 5.
       01 FAN-PACK-STOCK PIC 999 VALUE 24.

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
       01 DISPLAY-PRICE PIC Z(6)9.99.
       01 SHOP-ACTIVE PIC X VALUE "Y".

       PROCEDURE DIVISION.
           PERFORM UNTIL SHOP-ACTIVE = "N"
               MOVE RYZEN-5600-STOCK TO DISPLAY-STOCK
               MOVE RYZEN-7800X3D-STOCK TO DISPLAY-STOCK-1
               MOVE INTEL-I5-STOCK TO DISPLAY-STOCK-2
               MOVE B550M-STOCK TO DISPLAY-STOCK-3
               MOVE B650-STOCK TO DISPLAY-STOCK-4
               MOVE RTX-4060-STOCK TO DISPLAY-STOCK-5
               MOVE RX-7800XT-STOCK TO DISPLAY-STOCK-6
               MOVE DDR4-KIT-STOCK TO DISPLAY-STOCK-7
               MOVE DDR5-KIT-STOCK TO DISPLAY-STOCK-8
               MOVE NVME-SSD-STOCK TO DISPLAY-STOCK-9
               MOVE SATA-SSD-STOCK TO DISPLAY-STOCK-10
               MOVE PSU-650W-STOCK TO DISPLAY-STOCK-11
               MOVE PSU-850W-STOCK TO DISPLAY-STOCK-12
               MOVE AIR-COOLER-STOCK TO DISPLAY-STOCK-13
               MOVE AIO-COOLER-STOCK TO DISPLAY-STOCK-14
               MOVE ATX-CASE-STOCK TO DISPLAY-STOCK-15
               MOVE MONITOR-STOCK TO DISPLAY-STOCK-16
               MOVE FAN-PACK-STOCK TO DISPLAY-STOCK-17

               DISPLAY "========================================"
               DISPLAY "           CTRL ALT DELIGHTS            "
               DISPLAY "========================================"
               DISPLAY "PROCESSORS"
               DISPLAY "1. AMD RYZEN 5 5600 - P6990.00 - STOCK "
                   DISPLAY-STOCK
               DISPLAY "2. AMD RYZEN 7 7800X3D - P21990.00 - "
                   "STOCK " DISPLAY-STOCK-1
               DISPLAY "3. INTEL CORE I5-14400F - P10990.00 - "
                   "STOCK " DISPLAY-STOCK-2
               DISPLAY "MOTHERBOARDS"
               DISPLAY "4. B550M MICRO-ATX MOTHERBOARD - "
                   "P5490.00 - STOCK " DISPLAY-STOCK-3
               DISPLAY "5. B650 ATX MOTHERBOARD - P9990.00 - "
                   "STOCK " DISPLAY-STOCK-4
               DISPLAY "GRAPHICS CARDS"
               DISPLAY "6. GEFORCE RTX 4060 8GB - P19990.00 - "
                   "STOCK " DISPLAY-STOCK-5
               DISPLAY "7. RADEON RX 7800 XT 16GB - P29990.00 - "
                   "STOCK " DISPLAY-STOCK-6
               DISPLAY "MEMORY"
               DISPLAY "8. 16GB DDR4 KIT (2 X 8GB) - P2490.00 - "
                   "STOCK " DISPLAY-STOCK-7
               DISPLAY "9. 32GB DDR5 KIT (2 X 16GB) - P4990.00 - "
                   "STOCK " DISPLAY-STOCK-8
               DISPLAY "STORAGE"
               DISPLAY "10. 1TB NVME SSD - P3790.00 - STOCK "
                   DISPLAY-STOCK-9
               DISPLAY "11. 1TB SATA SSD - P3190.00 - STOCK "
                   DISPLAY-STOCK-10
               DISPLAY "POWER SUPPLIES"
               DISPLAY "12. 650W 80+ BRONZE PSU - P3990.00 - "
                   "STOCK " DISPLAY-STOCK-11
               DISPLAY "13. 850W 80+ GOLD PSU - P6990.00 - "
                   "STOCK " DISPLAY-STOCK-12
               DISPLAY "COOLING"
               DISPLAY "14. TOWER AIR CPU COOLER - P1890.00 - "
                   "STOCK " DISPLAY-STOCK-13
               DISPLAY "15. 240MM AIO LIQUID COOLER - P4990.00 - "
                   "STOCK " DISPLAY-STOCK-14
               DISPLAY "CASES AND FANS"
               DISPLAY "16. AIRFLOW ATX MID-TOWER CASE - "
                   "P3490.00 - STOCK " DISPLAY-STOCK-15
               DISPLAY "DISPLAYS"
               DISPLAY "17. 27-INCH 1440P IPS MONITOR - "
                   "P14990.00 - STOCK " DISPLAY-STOCK-16
               DISPLAY "18. 120MM CASE FAN 3-PACK - P890.00 - "
                   "STOCK " DISPLAY-STOCK-17

               MOVE ZERO TO PRODUCT-CHOICE
               PERFORM UNTIL PRODUCT-CHOICE >= 1
                   AND PRODUCT-CHOICE <= 18
                   DISPLAY "Choose part (1-18): "
                       WITH NO ADVANCING
                   ACCEPT PRODUCT-CHOICE
                   IF PRODUCT-CHOICE < 1 OR PRODUCT-CHOICE > 18
                       DISPLAY "Invalid choice. Enter 1 to 18."
                   END-IF
               END-PERFORM

               EVALUATE PRODUCT-CHOICE
                   WHEN 1
                       MOVE "AMD RYZEN 5 5600" TO ITEM-NAME
                       MOVE 699000 TO UNIT-PRICE-CENTS
                       MOVE RYZEN-5600-STOCK TO STOCK-AVAILABLE
                   WHEN 2
                       MOVE "AMD RYZEN 7 7800X3D" TO ITEM-NAME
                       MOVE 2199000 TO UNIT-PRICE-CENTS
                       MOVE RYZEN-7800X3D-STOCK TO STOCK-AVAILABLE
                   WHEN 3
                       MOVE "INTEL CORE I5-14400F" TO ITEM-NAME
                       MOVE 1099000 TO UNIT-PRICE-CENTS
                       MOVE INTEL-I5-STOCK TO STOCK-AVAILABLE
                   WHEN 4
                       MOVE "B550M MICRO-ATX MOTHERBOARD" TO ITEM-NAME
                       MOVE 549000 TO UNIT-PRICE-CENTS
                       MOVE B550M-STOCK TO STOCK-AVAILABLE
                   WHEN 5
                       MOVE "B650 ATX MOTHERBOARD" TO ITEM-NAME
                       MOVE 999000 TO UNIT-PRICE-CENTS
                       MOVE B650-STOCK TO STOCK-AVAILABLE
                   WHEN 6
                       MOVE "GEFORCE RTX 4060 8GB" TO ITEM-NAME
                       MOVE 1999000 TO UNIT-PRICE-CENTS
                       MOVE RTX-4060-STOCK TO STOCK-AVAILABLE
                   WHEN 7
                       MOVE "RADEON RX 7800 XT 16GB" TO ITEM-NAME
                       MOVE 2999000 TO UNIT-PRICE-CENTS
                       MOVE RX-7800XT-STOCK TO STOCK-AVAILABLE
                   WHEN 8
                       MOVE "16GB DDR4 KIT (2 X 8GB)" TO ITEM-NAME
                       MOVE 249000 TO UNIT-PRICE-CENTS
                       MOVE DDR4-KIT-STOCK TO STOCK-AVAILABLE
                   WHEN 9
                       MOVE "32GB DDR5 KIT (2 X 16GB)" TO ITEM-NAME
                       MOVE 499000 TO UNIT-PRICE-CENTS
                       MOVE DDR5-KIT-STOCK TO STOCK-AVAILABLE
                   WHEN 10
                       MOVE "1TB NVME SSD" TO ITEM-NAME
                       MOVE 379000 TO UNIT-PRICE-CENTS
                       MOVE NVME-SSD-STOCK TO STOCK-AVAILABLE
                   WHEN 11
                       MOVE "1TB SATA SSD" TO ITEM-NAME
                       MOVE 319000 TO UNIT-PRICE-CENTS
                       MOVE SATA-SSD-STOCK TO STOCK-AVAILABLE
                   WHEN 12
                       MOVE "650W 80+ BRONZE POWER SUPPLY" TO ITEM-NAME
                       MOVE 399000 TO UNIT-PRICE-CENTS
                       MOVE PSU-650W-STOCK TO STOCK-AVAILABLE
                   WHEN 13
                       MOVE "850W 80+ GOLD POWER SUPPLY" TO ITEM-NAME
                       MOVE 699000 TO UNIT-PRICE-CENTS
                       MOVE PSU-850W-STOCK TO STOCK-AVAILABLE
                   WHEN 14
                       MOVE "TOWER AIR CPU COOLER" TO ITEM-NAME
                       MOVE 189000 TO UNIT-PRICE-CENTS
                       MOVE AIR-COOLER-STOCK TO STOCK-AVAILABLE
                   WHEN 15
                       MOVE "240MM AIO LIQUID COOLER" TO ITEM-NAME
                       MOVE 499000 TO UNIT-PRICE-CENTS
                       MOVE AIO-COOLER-STOCK TO STOCK-AVAILABLE
                   WHEN 16
                       MOVE "AIRFLOW ATX MID-TOWER CASE" TO ITEM-NAME
                       MOVE 349000 TO UNIT-PRICE-CENTS
                       MOVE ATX-CASE-STOCK TO STOCK-AVAILABLE
                   WHEN 17
                       MOVE "27-INCH 1440P IPS MONITOR" TO ITEM-NAME
                       MOVE 1499000 TO UNIT-PRICE-CENTS
                       MOVE MONITOR-STOCK TO STOCK-AVAILABLE
                   WHEN 18
                       MOVE "120MM CASE FAN 3-PACK" TO ITEM-NAME
                       MOVE 89000 TO UNIT-PRICE-CENTS
                       MOVE FAN-PACK-STOCK TO STOCK-AVAILABLE
               END-EVALUATE

               IF STOCK-AVAILABLE = ZERO
                   DISPLAY "OUT OF STOCK. Choose another part."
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
                       WHEN 1 MOVE STOCK-LEFT TO RYZEN-5600-STOCK
                       WHEN 2 MOVE STOCK-LEFT TO RYZEN-7800X3D-STOCK
                       WHEN 3 MOVE STOCK-LEFT TO INTEL-I5-STOCK
                       WHEN 4 MOVE STOCK-LEFT TO B550M-STOCK
                       WHEN 5 MOVE STOCK-LEFT TO B650-STOCK
                       WHEN 6 MOVE STOCK-LEFT TO RTX-4060-STOCK
                       WHEN 7 MOVE STOCK-LEFT TO RX-7800XT-STOCK
                       WHEN 8 MOVE STOCK-LEFT TO DDR4-KIT-STOCK
                       WHEN 9 MOVE STOCK-LEFT TO DDR5-KIT-STOCK
                       WHEN 10 MOVE STOCK-LEFT TO NVME-SSD-STOCK
                       WHEN 11 MOVE STOCK-LEFT TO SATA-SSD-STOCK
                       WHEN 12 MOVE STOCK-LEFT TO PSU-650W-STOCK
                       WHEN 13 MOVE STOCK-LEFT TO PSU-850W-STOCK
                       WHEN 14 MOVE STOCK-LEFT TO AIR-COOLER-STOCK
                       WHEN 15 MOVE STOCK-LEFT TO AIO-COOLER-STOCK
                       WHEN 16 MOVE STOCK-LEFT TO ATX-CASE-STOCK
                       WHEN 17 MOVE STOCK-LEFT TO MONITOR-STOCK
                       WHEN 18 MOVE STOCK-LEFT TO FAN-PACK-STOCK
                   END-EVALUATE

                   MOVE ORDER-QUANTITY TO DISPLAY-QUANTITY
                   COMPUTE DISPLAY-PRICE =
                       ORDER-TOTAL-CENTS / 100
                   MOVE STOCK-LEFT TO DISPLAY-STOCK
                   DISPLAY " "
                   DISPLAY "---------- ORDER SUMMARY ----------"
                   DISPLAY "ORDER ACCEPTED: " ITEM-NAME
                   DISPLAY "QUANTITY: " DISPLAY-QUANTITY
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

           DISPLAY "Thank you for visiting Ctrl Alt Delights."
           STOP RUN.
