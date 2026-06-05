"use client"
import { useState } from "react"
export default function Home(){
    const[courses , setCourse] = useState <{nom :String , achete: boolean}[]> ([])
    const[nouvelleCourses , setNouvelleCourse] = useState("")

    function AjouterCourse(){
        if (nouvelleCourses == ""){
            return
        }
        setCourse([...courses, { nom :nouvelleCourses ,  achete: false}])
        setNouvelleCourse("")
    }

    function SupprimerCourse(index:number){
        const NouvelleListe = courses.filter((course , i) => i !== index)
        setCourse( NouvelleListe)

    }

    function cocherCourse(index: number){
     const nouvelleListe = courses.map((course, i) =>
    i== index ? {...course , achete: !course.achete} : course
    )
     setCourse(nouvelleListe)
    }

    return(
        <main style={{
            backgroundColor: "black",
            display: "flex",
            alignItems:"center",
            justifyContent: "center",
            minHeight: "100vh",
            flexDirection: "column"

        }}>

            <h1 style={{
                color: "#700f6b",
                fontSize: "48px",
                fontWeight: "bold",
                marginBottom: "24px",
                letterSpacing: "2px"           
            }}>Liste-Courses</h1>

            <p style={{
                color: "#d48787",
                    marginBottom: "24px",
                    fontSize: "20px"
            }}>
                {courses.length} course{courses.length !== 1 ? "s" : ""} restante{courses.length !== 1 ?"s" : ""}
            </p>

 
           <div style={{
              display: "flex", gap: "8px"
           }} >
            <input
            value={nouvelleCourses}
            type="text"
            placeholder="Entrer un courses..."
            onChange={(e) => setNouvelleCourse(e.target.value)}
            style={{
                padding: "10px",
                fontSize: "16px",
                borderRadius: "6px",
                border: "none",
                width: "300px"
            }}
            />
            <button onClick={AjouterCourse} 
            style={{
                padding: "10px 20px",
                backgroundColor: "white",
                color: "black",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold"
            }}>
                Ajouter</button>
                </div>

            {courses.map((course , index) => (
            <div key={index}
            style={{
                display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    backgroundColor: "#999",
                    padding: "12px 16px",
                     borderRadius: "8px",
                     marginTop: "8px",
                     width: "350px"
            }}> 
            <p style={{color: "black",textDecoration : course.achete? "line-through" : "none"
                }}>
                {course.nom}
                </p>

                <div style={{
                    display: "flex", gap: "8px"
                }}>

                    <button onClick={() => cocherCourse(index)}
                    style={{
                    backgroundColor: course.achete ? "green" : "#555",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    padding: "4px 10px",
                    cursor: "pointer"

                    }}>

                        {course.achete? "V" : "O"}
                    </button>

            <button onClick={() => SupprimerCourse(index)
                }
                style={{
                    padding: "4px 10px",
                        backgroundColor: "#701e1e",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontWeight: "bold"
                }}
            >Delete</button>
           </div>
           </div>
          ))}

          {courses.length ===0 && (
                    <p style={{ color: "#666", marginTop: "24px"}}>
                        Aucune Tache pour le moment...
                    </p>

          )}

          
        </main>
    )
}