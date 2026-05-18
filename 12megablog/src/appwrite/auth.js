import conf from "../conf/conf.js";
import { Client, Account, ID } from "appwrite";

export class AuthService {

    client = new Client();
    account;

    constructor() {

        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);

        this.account = new Account(this.client);
    }

    // ✅ CREATE ACCOUNT (FIXED)
    async createAccount({ email, password, name }) {

        try {

            return await this.account.create(
                ID.unique(),
                email,
                password,
                name
            );

        } catch (error) {

            console.log("AuthService :: createAccount :: error", error);
            throw error;
        }
    }

    // ✅ LOGIN
    async login({ email, password }) {

        try {

            return await this.account.createEmailPasswordSession(
                email,
                password
            );

        } catch (error) {

            console.log("AuthService :: login :: error", error);
            throw error;
        }
    }

    // ✅ GET CURRENT USER (FIXED)
    async getCurrentUser() {

        try {

            return await this.account.get();

        } catch (error) {

            if (error.code === 401) {
                return null;
            }

            console.log("AuthService :: getCurrentUser :: error", error.message);
            return null;
        }
    }

    // ✅ LOGOUT
    async logout() {

        try {

            await this.account.deleteSessions();
            return true;

        } catch (error) {

            console.log("AuthService :: logout :: error", error);
            return false;
        }
    }
}

const authService = new AuthService();
export default authService;