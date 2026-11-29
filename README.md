### Redis is an in-memory store, but it is not a solution to every problem. It is also not an alternative to a database. The database should be the single source of truth always. Some of the cases where we can use redis. =>
#### Redis can be used if we need to decrease the read pressure of the application.
#### It can be used if we need a shared counter, like rate-limiting a user.
#### Redis can be used if we need to run background jobs such as ---> email jobs, notification jobs, report generation.
#### It can be used to store data that is hot data / or recurring data. "products: all":[{},{}]
#### Redis can be used to store OTPs. ==> "otp:phone-no": {otp: 434343, ttl:3 min}
#### It can be used to store user sessions. [ "user:123": active;"user:456": inActive]
