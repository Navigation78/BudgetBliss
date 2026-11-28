# 0002: Read M-Pesa SMS messages to capture transactions

Date: 2026-11-29
Status: Accepted for the portfolio build. Production path still to be confirmed.

## Context
The app needs a user's personal M-Pesa transactions: money sent, money received,
balance, and proof that the transaction happened.

## Decision
Read M-Pesa SMS messages directly from the Android inbox with a native SMS library.

## Alternatives considered
- **Daraja API:** rejected. It is built for businesses with a Paybill or Till
  shortcode and cannot return the history of a personal M-Pesa number.
- **Notification listener:** rejected for now. It has no history, misses messages
  if the app is killed, and Google may treat it as a workaround for its SMS rules.
- **Statement import** (user uploads an M-Pesa statement): kept as a fallback.

## Implementation notes
- Filter by sender (MPESA) and by transaction code pattern.
- Parse amount, direction, transaction code and balance.
- Use the transaction code as a unique key to prevent duplicates.
- Store only M-Pesa messages, never the rest of the inbox.
- Sync parsed transactions to the backend described in 0003.

## Limitations
- Android only. iOS does not allow apps to read SMS.
- Depends on Safaricom keeping its message wording stable.
- Needs the SMS permission granted by the user.

## Production plan
Installing directly on a device needs no Google approval. For Google Play:
1. Apply under the "SMS-based financial transactions" exception, which Google
   grants case by case after review.
2. Submit the permission declaration in Play Console, explaining that reading
   M-Pesa messages is the core function.
3. Read the exact wording of the exception first. It is not confirmed that a
   personal budgeting app qualifies.
4. Request only what is needed, and store only M-Pesa messages.
5. Do not use a notification listener to obtain SMS data.
6. Keep statement import ready as a fallback if approval is refused.
7. Publish a clear privacy policy.

Policy details change. Recheck the Google Play SMS and Call Log policy before release.