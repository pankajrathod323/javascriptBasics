function runTwice(fun){
   fun();
   fun();
}

runTwice(function(){
  console.log(2+3);
})

const add =function () {
    console.log(3+3);
}
runTwice(add);