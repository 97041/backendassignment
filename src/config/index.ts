import dotenv from "dotenv";
import path from "path";
dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

const config = {
  connection_string: "postgresql://neondb_owner:npg_jv1wD0KMTaAU@ep-lingering-fog-ahy846az-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
  port: 5000,
  secret : "dfdfdfdfdfhgjhjhjh"
};

export default config;