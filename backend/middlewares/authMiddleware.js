import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  console.log("\n=== 🔐 MIDDLEWARE verifyToken INICIADO ===");
  
  const authHeader = req.headers.authorization;
  console.log("Authorization header:", authHeader);
  
  if (!authHeader) {
    console.log("❌ No hay header de autorización");
    return res.status(403).json({ error: "Token requerido" });
  }
  
  const token = authHeader.split(" ")[1];
  console.log("Token extraído:", token ? "Token presente" : "No token");
  
  if (!token) {
    console.log("❌ Token no válido en header");
    return res.status(403).json({ error: "Token no válido" });
  }
  
  console.log("🔍 Verificando token...");
  console.log("JWT_SECRET existe:", !!process.env.JWT_SECRET);
  
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      console.log("❌ Error verificando JWT:");
      console.log("Error name:", err.name);
      console.log("Error message:", err.message);
      return res.status(401).json({ error: "Token inválido o expirado" });
    }
    
    console.log("✅ Token válido. Payload:", decoded);
    
    if (!decoded.userId) {
      console.log("❌ No hay userId en el token");
      return res.status(401).json({ error: "Token inválido - no userId" });
    }
    
    // ✅ CRÍTICO: Asegurarse de que esta asignación funcione
    req.userId = decoded.userId;
    console.log("✅ req.userId asignado:", req.userId);
    console.log("✅ typeof req.userId:", typeof req.userId);
    console.log("✅ req object keys:", Object.keys(req));
    
    console.log("=== 🔐 MIDDLEWARE TERMINADO - PASANDO AL CONTROLLER ===\n");
    
    // ✅ IMPORTANTE: Llamar next() SIN return
    next();
  });
};