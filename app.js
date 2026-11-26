var japanCities = ["Tokyo", "Osaka", "Kyoto", "Yokohama", "Nagoya"];
for(var i=0;i<japanCities.length;i++){

console.log(japanCities[i]);

}
var studentsName = ["Ahmed", "Sara", "Hamza", "Sana", "Zain"];
for(var i=0;i<studentsName.length;i++){
    console.log("Welcome",studentsName[i]);
    
}
var numbers = [1, 2, 3, 4, 5];
var sum=0;

for(var o=0;o<numbers.length;o++){
   
sum+=numbers[o]
    
    
}
console.log(sum);
console.log("Even");


var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for(var i=0;i<numbers.length;i++){
    if(numbers[i] % 2 == 0){
        console.log(numbers[i]," :is Even");
        
    }
}

console.log("Odd");

var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for(var i=0;i<numbers.length;i++){

 if(numbers[i] % 2 != 0){
        console.log(numbers[i]," :is Odd");
        
    }

}
console.log("Division of 5");

var numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
for(var i=0;i<numbers.length;i++){
    if(numbers[i] % 5 == 0){
console.log(numbers[i],"Division of 5");

    }
}


var cities = ["Karachi", "Lahore", "Multan", "Islamabad", "Quetta"];
for(var i=0;i<cities.length;i++){
    if(cities[i]!="Karachi" && cities!="Multan"){
        console.log(cities[i]);
        
    }
    
}

var studentsName = ["Ahmed", "Sara", "Hamza", "Sana", "Zain"];
for(var i=0;i<studentsName.length;i++){
    if(studentsName.length==4){
console.log(studentsName[i]);

    }
    break
}



var cities = ["Karachi", "Lahore", "Multan", "Islamabad", "Quetta"]
console.log("1.-->asending<--to desending");


for(var i=0;i<cities.length;i++){


    
    if(cities[i]=="Karachi"||cities[i]=="Multan"){
continue
    }
    console.log(cities[i]);
}

var students = [
  "Ayesha",
  "Bilal",
  "Zainab",
  "Usman",
  "Fatima",
  "Hamza",
  "Sara",
  "Ali"
];
console.log("-->Names of Students<--");

for(var i=0;i<students.length;i++){
    if(i==4){
        break
    }
    console.log(students[i]);
    
}


var numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
for(var i=0;i<numbers.length;i++){
    console.log(numbers[i],"x by 2 is : ",numbers[i]*2);
    
}


var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
for(var i=numbers.length;i>=0;i--){
console.log(numbers[i]);

}

