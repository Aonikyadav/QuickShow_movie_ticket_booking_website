import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () => console.log('Database connected'));
    const base = process.env.MONGODB_URI || '';
    const dbName = process.env.MONGODB_DB || 'quickshow';
    const needsDb = !/mongodb(\+srv)?:\/\/[^\/]+\/[^^/?]+/.test(base);
    const uri = needsDb ? `${base.replace(/\/+$/,'')}/${dbName}` : base;
    await mongoose.connect(uri);
  } catch (error) {
    console.log(error.message);
  }
};

export default connectDB;
