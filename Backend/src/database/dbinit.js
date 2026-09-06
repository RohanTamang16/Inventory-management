const {Client} = require('pg')
const dotenv = require('dotenv').config()

const client = new Client({
     user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: "postgres",
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
})

const createDatabase = async () => {
    try {
        await client.connect()

        console.log("Connected to postgres")

        const result = await client.query(
            `SELECT 1 FROM pg_database WHERE datname = 'inventory'`
        );

        if(result.rows.length === 0)
        {
            await client.query("CREATE DATABASE inventory")
            console.log("inventory databse created")
        }else{
            console.log("Database inventory already exists")
        }
        
        await client.end()
    } catch (error) {
        console.error("Database initialization failed: ", error)
        await client.end()
    }
}
createDatabase()