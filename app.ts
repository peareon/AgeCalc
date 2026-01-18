function personAge(birthDate: Date): number{
    const today: Date = new Date();
    const age: number = today.getFullYear() - birthDate.getFullYear();
    const monthDifference: number = today.getMonth() - birthDate.getMonth(); 
    if (monthDifference <= 0){
        return age - 1;
    }
    return age;
}

console.log(personAge(new Date('1997/06/02')));