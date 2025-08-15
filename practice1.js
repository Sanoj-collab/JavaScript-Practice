let data = "Sectet information";

class user{
    constructor(name, email){
        this.name = name;
        this.email = email;
    }
    viewData(){
     console.log("data = ", data);
    }
    viewWork(){
        console.log("study");
    }

}
class Admin extends user{
    constructor(name, email){
        super(name,email);
    }
    editData(){
        //console.log("edit website data ...");
        data = "Some new data of the user."
    }
}

let stu1 = new user("sanoj","abc@gmail.com");
let stu2 = new user("GAurav","gaurav@gmail.com"); 
let admin1 = new Admin("admin","admin@gmail.com");