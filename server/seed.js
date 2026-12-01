import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Product from "./models/Product.js";
import User from "./models/User.js";

dotenv.config();

const products = [
  { name:"Air Motion Pro", brand:"Nike", category:"Sports", description:"Lightweight running shoes for everyday comfort.", price:3499, originalPrice:4499, images:["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900"], sizes:[{size:7,stock:10},{size:8,stock:15},{size:9,stock:12},{size:10,stock:8}], colors:["Red","Black"], isFeatured:true },
  { name:"Urban Classic", brand:"Puma", category:"Casual", description:"Modern casual shoes for daily lifestyle.", price:2799, originalPrice:3499, images:["https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900"], sizes:[{size:7,stock:8},{size:8,stock:10},{size:9,stock:12}], colors:["White","Black"], isFeatured:true },
  { name:"Street Runner", brand:"Adidas", category:"Sneakers", description:"Stylish streetwear sneakers with a comfortable fit.", price:4299, originalPrice:4999, images:["https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=900"], sizes:[{size:8,stock:10},{size:9,stock:8},{size:10,stock:7}], colors:["Black","Grey"], isFeatured:true },
  { name:"Classic White", brand:"Nike", category:"Casual", description:"Minimal white shoes for a clean everyday look.", price:3199, originalPrice:3999, images:["https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900"], sizes:[{size:6,stock:5},{size:7,stock:10},{size:8,stock:12},{size:9,stock:8}], colors:["White"], isFeatured:true },
  { name:"Power Flex", brand:"Reebok", category:"Sports", description:"Supportive footwear for training and active movement.", price:2499, originalPrice:2999, images:["https://images.unsplash.com/photo-1552346154-21d32810aba3?w=900"], sizes:[{size:7,stock:7},{size:8,stock:9},{size:9,stock:10}], colors:["Black","White"], isFeatured:false },
  { name:"Formal Edge", brand:"Woodland", category:"Formal", description:"Smart formal footwear for professional occasions.", price:3899, originalPrice:4599, images:["https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=900"], sizes:[{size:8,stock:6},{size:9,stock:8},{size:10,stock:5}], colors:["Brown","Black"], isFeatured:false }
];

try {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(products);

  const email = "admin@solestyle.local";
  const hashedPassword = await bcrypt.hash("Admin@12345", 12);
  const existing = await User.findOne({ email });

  if (existing) {
    existing.name = "SoleStyle Admin";
    existing.password = hashedPassword;
    existing.role = "admin";
    await existing.save();
  } else {
    await User.create({
      name: "SoleStyle Admin",
      email,
      password: hashedPassword,
      role: "admin"
    });
  }

  console.log("Seed complete: 6 products available.");
  console.log("Demo admin: admin@solestyle.local / Admin@12345");
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
