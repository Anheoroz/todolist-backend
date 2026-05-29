var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
require('dotenv').config();
var cors = require('cors');
var connectDB = require('./config/db');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var tasksRouter = require('./routes/tasks');
var goalsRouter = require('./routes/goals');

var app = express();

async function initializeDataBase() {
  try {
    const database = (process.env.DATABASE || '').toUpperCase();
    if (database === 'MONGODB' || process.env.MONGO_URI) {
      await connectDB();
    } else {
      console.warn('No valid database specified.');
    }
  } catch (error) {
    console.error('Error initializing database:', err);
    process.exit(1);
  }
}

initializeDataBase();


// view engine setup
app.use(cors());
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);

app.use((req, res, next) => {
  const protectedRoutes = ['/users', '/tasks', '/goals'];
  const isProtectedRoute = protectedRoutes.some((route) => req.path === route || req.path.startsWith(route + '/'));

  if (!isProtectedRoute || req.method === 'OPTIONS') {
    return next();
  }

  if (req.headers.authorization && req.headers.authorization === '123456'){
    return next();
  }

  return res.status(401).json({ error: 'Unauthorized' });
});

app.use('/users', usersRouter);
app.use('/tasks', tasksRouter);
app.use('/goals', require('./routes/goals'));

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
