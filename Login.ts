function Login( userName: string, email: string, password: string) : string
{
    return `Your username is : ${userName} and your email : ${email}, and your password is ${password};`
}
let loginUser = Login("Omar", "omar@outlook.com", "123456789abc");

console.log(loginUser);