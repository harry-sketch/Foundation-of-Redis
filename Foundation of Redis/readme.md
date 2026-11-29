# Redis

### Redis is a in-memory storage but it is not a solution of every problem. It is also not an alternative of database. Databse should be the single soruce of truth always. Some of the cases where we can use redis. => 

#### Redis can be used if we need to decrease the read pressure of the application.
#### It can be used if we need a shared counter like rate limit a user. 
#### Redis can be used if we need to run background jobs such as ---> email jobs, notification jobs, report generation.
#### It can be used to store data which are hot data / or recurring data. "products:all":[{},{}]
#### Redis can be used to store OTPs. ==> "otp:phone-no": {otp: 434343, ttl:3 min}
#### It can be used to store user session. [ "user:123": active;"user:456": inActive]