const app = express();

app.use(cors());
app.use(express.json());

const healthRoutes = require("./routes/health.routes");

app.use("/api",healthRoutes);

app.get("/", (req, res)=>{
    
    res.status(200).json({
        success:true,
         message: "Event Ticket Booking App is running.."
    });
});