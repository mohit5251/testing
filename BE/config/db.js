import mongoose from "mongoose";

export const connectDB = async () => {
  const URI = process.env.MONGOOSE_URL;
  try {
    await mongoose.connect(URI);
    console.log("Db Connected");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};
