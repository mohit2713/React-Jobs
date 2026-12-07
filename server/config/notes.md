                         USERS
              ┌─────────────────────────┐
              │ id                      │
              │ name                    │
              │ email                   │
              │ password_hash            │
              │ role                    │
              └───────────┬─────────────┘
                          │
               ┌──────────┴──────────┐
               │                     │
          EMPLOYER               JOB SEEKER
               │                     │
               │                     │
               ▼                     │
             JOBS                    │
      ┌─────────────────┐            │
      │ id              │            │
      │ title           │            │
      │ employer_id ────┘            │
      │ company         │            │
      │ location        │            │
      │ salary          │            │
      │ description     │            │
      └────────┬────────┘            │
               │                     │
               │                     │
               ▼                     │
        APPLICATIONS ◄───────────────┘
      ┌─────────────────────┐
      │ id                  │
      │ job_id              │
      │ job_seeker_id       │
      │ status              │
      │ applied_at          │
      └─────────────────────┘






✅ users table
✅ JOB_SEEKER / EMPLOYER roles
✅ jobs table
✅ employer_id
✅ jobs → users foreign key
✅ applications table
✅ applications → jobs foreign key
✅ applications → users foreign key
✅ application status
✅ duplicate application protection
✅ test users
✅ test application