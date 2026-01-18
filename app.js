function personAge(birthDate) {
    var today = new Date();
    var age = today.getFullYear() - birthDate.getFullYear();
    var monthDifference = today.getMonth() - birthDate.getMonth();
    if (monthDifference <= 0) {
        return age - 1;
    }
    return age;
}
console.log(personAge(new Date('1997/06/02')));
