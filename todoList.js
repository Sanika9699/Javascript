//Creating a ToDo List
let todo = [];

let req= prompt("Enter your request");

while(true){

        if(req=="quit"){
                console.log("Quiting the app ");
                break;
        }
        else if(req=="list"){
                console.log("--------------------------");
                for(let i=0; i<todo.length; i++){
                        console.log(i, todo[i]);
                }
                console.log("--------------------------");
        }
        else if(req=="add"){
                let task= prompt("Add your task");
                todo.push(task);
                console.log("task added");
        }
        else if(req=="delete"){
                let index= prompt("Enter the index of task you want to delete");
                todo.splice(index,1);
                console.log("task deleted");

        }
        else{
                console.log("Wrong request");
        }
        req= prompt("Enter your request");
}
