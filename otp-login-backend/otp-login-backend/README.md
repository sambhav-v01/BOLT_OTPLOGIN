# OTP Login Backend (Spring Boot)

Layers: controller -> service -> repository -> PostgreSQL. DTOs (records) separate the API from entities; `GlobalExceptionHandler` formats all errors.

## Run locally
1. Create a Postgres DB: `createdb otp_login`
2. Apply schema: `psql otp_login -f db/schema.sql` (optional: `db/seed.sql`)
3. `mvn spring-boot:run` (override DB with env vars `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`)

## Endpoints
| Method | Path | Body / Query | Result |
|---|---|---|---|
| POST | /api/users/register | `{email, firstName, lastName}` | 201 `{userId,email,firstName,lastName,code}` |
| GET | /api/users/recognize?email= | | 200 `{registered}` |
| POST | /api/auth/verify-code | `{email, code}` | 200 `{verified,userId,firstName,lastName}` or 401 |
| POST | /api/checkout | `{email, phone, shippingAddress, userId?}` | 201 `{orderId,message}` |

Errors: `{timestamp,status,error,message,path,fieldErrors?}`

## Deploy
`Dockerfile` included. Set env vars `DB_URL` (jdbc:postgresql://...), `DB_USERNAME`, `DB_PASSWORD`, `CORS_ORIGINS` (your frontend URL).
