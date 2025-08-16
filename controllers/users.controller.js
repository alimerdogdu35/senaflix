

const User = require("../models/user.model");

exports.loginPost = async (req, res) => {
    try {
      const { email, password } = req.body;
  
      const user = await User.findOne({ email: email });
  
      if (!user) {
        return res.redirect("/register"); // Kullanıcı bulunamadıysa yönlendir
      }
  
      
      req.session.user = {
        id: user._id,
        userName: user.userName,
        email: user.email
      };
  
      return res.redirect("/");
    } catch (error) {
      console.error("Login hatası: " + error);
      return res.redirect("/login"); 
    }
  };
  exports.registerPost = async (req,res)=>{
    try {
      await User.create(req.body);
      res.redirect("/login");
  } catch (error) {
  
  }
  }
  