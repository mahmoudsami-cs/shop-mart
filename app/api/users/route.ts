import { NextResponse } from "next/server"
//prisma ==> database
export async function GET() {
const users = {
    message: 'success',
   users: [
    {name:'ahmed',id:123,age:45},
    {name:'ali',id:143,age:35},
    {name:'hamza',id:223,age:20},
]
}
    return NextResponse.json(users)
}