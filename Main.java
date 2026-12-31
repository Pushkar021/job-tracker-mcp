// // // // // public class Main {
// // // // //     public static void main(String[] args) {
// // // // //         final int age = 20;
// // // // //         String company = "Rapidops";
// // // // //         int stipend = 15000;
// // // // //         double cgpa = 9.66;
// // // // //         boolean applied = true;

// // // // //         System.out.println("Company: " + company);
// // // // //         System.out.println("Stipend: " + stipend);
// // // // //         System.out.println("CGPA: " + cgpa);
// // // // //         System.out.println("Applied: " + applied);
// // // // //     System.out.println(age);
// // // // //     }
   
    
// // // // // }



// // // // public class Main {

// // // //     static int add(int a, int b) {
// // // //         return a + b;
// // // //     }

// // // //     static void announce(){
// // // //         System.out.println("this is the announcement ");
// // // //     }
// // // //     static void greet(String name) {
// // // //     System.out.println("Hello " + name);
// // // // }
// // // // static String checkEligibility(double cgpa) {
// // // //     if (cgpa >= 7.0) {
// // // //         return "Eligible";
// // // //     } else {
// // // //         return "Not Eligible";
// // // //     }
// // // // }
// // // //     public static void main(String[] args) {
// // // //         announce();
// // // //         greet("Pushkar");
// // // //         int result = add(10, 20);
// // // //         System.out.println(result);
// // // //         System.out.println(checkEligibility(0.9));
// // // //     }
// // // // }


// // // class Application{
// // //    String company;
// // //     String role;
// // //     int stipend;

// // //     Application(String company,String role,int stipend){
// // //         this.company = company;
// // //         this.role = role;
// // //         this.stipend = stipend;
// // //     }
// // // }
// // // public class Main{
// // //     public static void main(String [] args){
// // //         // Application application1 = new Application();
// // //         // application1.company = "Google";
// // //         // application1.stipend = 20000;
// // //         // application1.role="intern";
// // //         // System.out.println(application1.company);
// // //         // System.out.println(application1.role);
// // //         // System.out.println(application1.stipend);
// // //         // System.out.println(application1);
// // //         Application application2 = new Application("facebook","Devloper",12000);
// // //         System.out.println(application2.company);
// // //         System.out.println(application2.role);
// // //         System.out.println(application2.stipend);

        


// // //     }
// // // }






// // class Application {
// //     private String company;
// //     private int stipend;

// //     Application(String company, int stipend) {
// //         this.company = company;
// //         setStipend(stipend);
// //     }

// //     public String getCompany() {
// //         return company;
// //     }

// //     public void setCompany(String company) {
// //         this.company = company;
// //     }

// //     public int getStipend() {
// //         return stipend;
// //     }

// //     public void setStipend(int stipend) {
// //         if (stipend >= 0) {
// //             this.stipend = stipend;
// //         }
// //     }
// // }

// // public class Main{
// //     public static void main(String []args){
// //         Application application1 = new Application("Google",5000);
// //         System.out.println(application1.getCompany());
// //         System.out.println(application1.getStipend());
// // application1.setStipend(-29);
// //         System.out.println(application1.getStipend());
// //     }
// // }


// interface Payment{
//     void pay(int stipend);
// } 


// class UPI implements Payment {

//     @Override
//     public void pay(int amount) {
//         System.out.println("Paid using UPI: " + amount);
//     }
// }


// public class Main{
//     public static void main(String []args){
//         UPI upi = new UPI();
//         upi.pay(20000);
//     }
// }


import java.util.*;
public class Main{
    public static void main(String []args){
        List<String> companies= new ArrayList<>();

        companies.add("Google");
        companies.add("Amazon");
        companies.add("Microsoft");
        System.out.println(companies);
    }
}