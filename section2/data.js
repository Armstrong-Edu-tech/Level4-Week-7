db.students.insertMany([
  { name: "Ali", age: 20, city: "Cairo", grades: [85, 90, 88] },
  { name: "Mona", age: 25, city: "Alexandria", grades: [92, 76, 89] },
  { name: "Youssef", age: 22, city: "Giza", grades: [70, 68, 75] }
])

db.students.find()



db.students.updateOne(
  { name: "Ali" },
  { $set: { city: "Tanta" } }
)


db.students.deleteOne({ name: "Youssef" })


db.students.find({ age: { $gt: 21 } })


db.students.find({
  grades: { $elemMatch: { $gt: 90 } }
})

