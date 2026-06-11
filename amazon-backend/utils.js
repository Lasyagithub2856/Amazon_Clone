import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    console.error('FATAL: JWT_SECRET environment variable is required');
    process.exit(1);
}

export const generateToken = (user) => {
    return jwt.sign({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
    }, JWT_SECRET,
    {
        expiresIn: '30d',
    });
}

export const isAuth = (req,res,next) => {
    const authorization = req.headers.authorization;

    if(authorization){
        const token = authorization.slice(7, authorization.length);
        jwt.verify(token, JWT_SECRET,
        (err,decode) => {
            if(err){
                res.status(401).send({message: "Invalid token"});
            }
            else{
                req.user = decode;
                next();
            }
        })
    }
    else{
        res.status(401).send({message: "No token"});
    }
}



export const isAdmin = (req,res,next) => {
    if(req.user && req.user.isAdmin) {
        next();
    }
    else{
        res.status(401).send({message: "Invalid admin token"});
    }
}