import mongoose,{Schema} from "mongoose";

const technicalQuestionSchema= new Schema({
    question:{
        type:String,
        required:[true,'Technical question is required'],
    },
    answer:{
        type:String,
        required:[true,'Technical answer is required'],
    },
    intention:{
        type:String,
        required:[true,'Intention is required'],
    }
},{
    _id:false,
})

const behavioralQuestionSchema= new Schema({
    question:{
        type:String,
        required:[true,'Technical question is required'],
    },
    answer:{
        type:String,
        required:[true,'Technical answer is required'],
    },
    intention:{
        type:String,
        required:[true,'Intention is required'],
    }
},{
    _id:false,
})

const skillGapSchema= new Schema({
    skill:{
        type:String,
        required:[true,'Skill is required'],
    },
    severity:{
        type:String,
        enum:['low','medium','high'],
        required:[true,'Severity is required'],     
    }},{
    _id:false,
})

const preparationSchema= new Schema({
    day:{
        type:Number,
        required:[true,'Day is required'],
    },
    focus:{
        type:String,
        required:[true,'Focus is required'],
    },
    tasks:{
        type:[String],
        required:[ true, "Task is required"],
    }
})
const interviewSchema= new Schema({
    jobDescription:{
        type:String,
        required:true,
    },
    resume:{
        type:String,
    },
    SelfDescription:{
        type:String,
    },
    matchScore:{
        type:Number,
        min:0,
        max:100,
    },
    technicalQuestions:[technicalQuestionSchema],
    behavioralQuestions:[behavioralQuestionSchema],
    skillGaps:[skillGapSchema],
    preparationPlan:[preparationSchema],
    title:{
        type:String,
        required:true,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    }

},{
    timestamps:true,
})

export const interviewReport= mongoose.model("interviewReport",interviewSchema);