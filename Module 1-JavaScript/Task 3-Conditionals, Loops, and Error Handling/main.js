let events = [
    {name:"Music", seats:10},
    {name:"Dance", seats:0}
];

events.forEach(event => {

    if(event.seats > 0){
        console.log(event.name + " Available");
    }
    else{
        console.log(event.name + " Full");
    }

});

try{

    let seats = 0;

    if(seats <= 0){
        throw "No Seats Available";
    }

}catch(error){

    console.log(error);

}