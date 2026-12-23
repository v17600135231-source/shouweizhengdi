const cloud=require('wx-server-sdk')
const {handle}=require('./handler')
cloud.init({env:cloud.DYNAMIC_CURRENT_ENV})
exports.main=event=>handle(cloud,process.env,event)
