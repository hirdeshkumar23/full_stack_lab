require('dotenv').config();
const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const methodOverride = require('method-override');

const User = require('./models/user');

// Connect to MongoDB
const dbUrl = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/fullstack_practical';
mongoose.connect(dbUrl, { useNewUrlParser: true, useUnifiedTopology: true });
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', () => {
	console.log('Connected to MongoDB');
});

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));

app.use(session({
	secret: process.env.SESSION_SECRET || 'keyboard cat',
	resave: false,
	saveUninitialized: false
}));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(async (username, password, done) => {
	try {
		const user = await User.findOne({ username });
		if (!user) return done(null, false, { message: 'Incorrect username.' });
		const valid = await user.validatePassword(password);
		if (!valid) return done(null, false, { message: 'Incorrect password.' });
		return done(null, user);
	} catch (err) {
		return done(err);
	}
}));

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
	try {
		const user = await User.findById(id);
		done(null, user);
	} catch (err) {
		done(err);
	}
});

// make user & flash messages available to all templates
app.use((req, res, next) => {
	res.locals.currentUser = req.user;
	res.locals.success = req.flash('success');
	res.locals.error = req.flash('error');
	next();
});

// Routes
const userRoutes = require('./routes/users');
const bookRoutes = require('./routes/books');
app.use('/', userRoutes);
app.use('/', bookRoutes);

app.get('/', (req, res) => {
	res.redirect('/books');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
	console.log(`Server running on port ${port}`);
});