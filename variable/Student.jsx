import React from 'react'

function Student() {
    const Student = [ 
        {
            id:1,
            name:"Dara",
            gender:"Male",
            score1:99.89,
            score2:99.89,
            score3:99.89,
            score4:99.89,
        },
        {
            id:2,
            name:"Jack",
            gender:"Male",
            score1:91.89,
            score2:90.89,
            score3:99.89,
            score4:98.89,
        },
        {
            id:3,
            name:"Poy",
            gender:"Male",
            score1:95.89,
            score2:90.89,
            score3:97.89,
            score4:92.89,
        },
        {
            id:4,
            name:"Dara",
            gender:"Male",
            score1:19.89,
            score2:10.89,
            score3:10.89,
            score4:20.89,
        },
    ];

    
  return (
    <div>

<table width="80%" align='center' border="2">
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Gender</th>
                    <th>PHP</th>
                    <th>CSS</th>
                    <th>HTML</th>
                    <th>JSX</th>
                    <th>Total</th>
                    <th>Everage</th>
                    <th>Grade</th>
                </tr>
        {Student.map((s)=> {

            let total = s.score1 + s.score2 + s.score3 + s.score4;
            let avg = total / 4;

            let grade;

            if(avg >= 90){
                grade = "A";
            }else if(avg >= 80){
                grade = "B";
            }else if(avg >= 70){
                grade = "C";
            }else if(avg >= 60){
                grade = "D";
            }else if(avg >= 50){
                grade = "E";
            }else{
                grade = "F";
            }

           return (
            
            
                <tr>
                    <th>{s.id}</th>
                    <th>{s.name}</th>
                    <th>{s.gender}</th>
                    <th>{s.score1}</th>
                    <th>{s.score2}</th>
                    <th>{s.score3}</th>
                    <th>{s.score4}</th>
                    <th>{total}</th>
                    <th>{avg}</th>
                    <th>{grade}</th>
                </tr>
            
        )})}
        </table>
      
    </div>
  )
}

export default Student
