// sablonas pagal kuri kepsim
class User{
    constructor(name, email, role){
        this.name = name;
        this.email = email;
        this.role = role;
    }
    // kuriamas metodas prfile()
    getProfile(){ // getter void - returnina kazka
        console.log(`Name: ${this.name}, email: ${this.email}, role: ${this.role}`)
    }
    // metodai skirstomi i tipus - getter ir setter(nustato)
    // grazina masyva
    getProfileData(){ // getter
        return[
            this.name,
            this.email,
            this.role
        ]
    }
    setName(name){ // setteriai - nustato
        this.name = name;
    }
    setEmail(email){
        this.email = email;
    }
    setRole(){
        this.role = this.role;
    }
}
// panaudojimas
const userOne = new User("Tomas", "tomas@gmail.com", "admin")
userOne.getProfile() // norint gauti tik objekta
console.log(userOne.getProfileData()) // norint gauti VISA masyva - visus jo duomenis
userOne.setName("Tadas");
userOne.getProfile()

// ----------------------------------------------------------------------------
// PAVELDIMUMAS - EXTENDS CLASS
class Teacher extends User{
    constructor(name,email,role, school, subject){
        super(name, email, role); //call constructor on base class
        this.school = school;
        this.subject = subject;
    }
    getProfile(){
        super.getProfile();
        console.log(`School: ${this.school}, subject: ${this.subject}`)
    }
}
const teacher = new Teacher("Ieva", "ieva@gmail.com", "teacher", "KITM", "JS");
teacher.getProfile()