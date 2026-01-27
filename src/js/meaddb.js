export class meal {
  constructor(category,difficulty,questNum) {
    this.category = category
    this.difficulty = difficulty
    this.NumOfQuestions =  questNum
  }

 async getMeal(){
   let response = await fetch(`https://nutriplan-api.vercel.app/api/meals/random?count=25`)
   let allData = await response.json()
  return allData.results;
   
  }


}