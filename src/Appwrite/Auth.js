import { Client, Account, ID } from "appwrite";
import Config from '../Configration/Config'
  

export class AuthServices {
     client = new Client()
    account;
    // to make new for each client
    constructor(client){
        this.client
        .setProject(Config.appwriteProjectid)
        .setEndpoint(Config.appwriteUrl);
        this.account=new Account(client)
    }
   // First function
   async  createAccount({email, password, name}) {
    try {
    const userAccount = await this.account.create(ID.unique(),email,password)
    if (userAccount) {
        // account ho to direct login
        return this.login({email,password})
    } else {
        return userAccount
    }
    console.log(user)
} catch (e){
    throw e
}
   }
   async login({email,password}){
       try {
        return await this.account.createEmailPasswordSession(email, password);
        
       } catch (error) {
        throw error
        
       }
   }
   async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            throw error
        }
       // error ay na aye value null
        return null;
    }
     async logout({email,password}){
       try {
        return await this.account.deleteSessions();
        
       } catch (error) {
        throw error
        
       }
   }
   
}
const authServices = new AuthServices()
export default authServices
