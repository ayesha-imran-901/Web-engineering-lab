# Database Notes – Lab 09

## Task 3: Break the Rules

### 1. Foreign Key Constraint
Constraint: bookings_slot_id_slots_id_fk

The booking was rejected because slot 999 does not exist.
This rule prevents students from booking invalid slots.

### 2. Valid Booking
Ali's Friday booking was saved successfully.

### 3. Unique Constraint
Constraint: one_booking_per_student

The booking was rejected because Ali already booked Friday.
This rule prevents duplicate bookings.

### 4. Check Constraint
Constraint: capacity_positive

The slot was rejected because its capacity was 0.
This rule ensures that every slot has a positive capacity.

## Task 4: Transaction for Booking

Sara and Omar booked Monday successfully.
Zain's booking was rejected because Monday was full.

The group booking failed because Bilal used an invalid slot ID.
The transaction rolled back Hina and Zara's bookings as well.

Wednesday bookings saved: 0.

A transaction ensures that either all changes are saved
or none of them are saved.

## Task 5 - Query Optimization

Before Index:
- Scan type: Sequential Scan
- Execution time: 35.660 ms

After Index:
- Scan type: Index Scan
- Execution time: 1.991 ms

Observation:
The index reduced the execution time and made the query faster.