import { Locator, Page } from "@playwright/test";
 
export class LoginPage{
    page:Page;
    username:Locator;
    password:Locator;
    signUp:Locator;
 
    constructor(page:Page){
        this.page=page
        this.username=this.page.locator('[id="user"]');
        this.password=this.page.locator('[id="password"]');
        this.signUp=this.page.locator('[id="loginButton"]');   
    }
    // Launch the URL 
    public async launchUrl(url:string) {
        await this.page.goto(url);
    }
    // Login Credential
    public async login(username: any,  password: any ) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signUp.click();
        }
}





