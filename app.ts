type UserRole = "Admin" | "User" | "Guest"; 


interface AppUser {
  id: number;                        
  username: string;                 
  isPremium: boolean;               
  hobbies: string[];                 
  preferences: object;              
  role: UserRole;                   
  backupData?: any;                  
}

const findUser = (identifier: number | string, users: AppUser[]): AppUser | undefined => {
  return users.find(user => {
    if (typeof identifier === "number") {
      return user.id === identifier;
    } else {
      return user.username.toLowerCase() === identifier.toLowerCase();
    }
  });
};                                                                                                     

function printAccountDetails(user: AppUser): void {
  console.log(`\n=== Account: ${user.username} [${user.role}] ===`);
  console.log(`ID: ${user.id} | Premium: ${user.isPremium}`);
  console.log(`Hobbies: ${user.hobbies.join(", ")}`);
  
  if (user.backupData) {
    console.log(`Backup: ${user.backupData}`);
  }
}

const dataset: AppUser[] = [
  {
    id: 428,
    username: "Kanwal Afrin Sheikh", 
    isPremium: true,                 
    hobbies: ["Coding", "Designing"],
    preferences: { theme: "dark" },  
    role: "Admin",                   
    backupData: "Backup data for Kanwal Afrin Sheikh"   
  },
  {
    id: 429,
    username: "Khadija",
    isPremium: false,
    hobbies: ["Reading", "Blogging"],
    preferences: { theme: "light" },
    role: "User"  
  },
  {
    id: 430,
    username: "Anum Amir",
    isPremium: true,
    hobbies: ["Photography"],
    preferences: { language: "en" },
    role: "Guest",
    backupData: { files: ["document1.pdf","image1.jpg" ] }      
  }
];


const firstUser = findUser("Kanwal Afrin Sheikh", dataset);
if (firstUser) printAccountDetails(firstUser);


const secondUser = findUser(429, dataset);
if (secondUser) printAccountDetails(secondUser);


const thirdUser = findUser("Anum Amir", dataset);
if (thirdUser) printAccountDetails(thirdUser);

