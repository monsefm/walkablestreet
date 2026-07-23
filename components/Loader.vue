<template>
  <div class="overlay-loader">
    <div class="loader-img">
      <b-img class="walky-loader" src="@/assets/images/walky.svg"/>
    </div>
    <div class="loader"></div>
    <div class="loader-message">Loading data</div>
  </div>
</template>

<style lang="sass">
.overlay-loader
  position: fixed
  background-color: rgba(0,0,0,0.8)
  height: 100%
  width: 100%
  z-index: 9999
  .loader-img 
    display: block
    position: absolute
    left: calc(50% - 25px)
    top: calc(50% - 25px)
    .walky-loader
      width: 50px
      height: 50px
  .loader
    display: block
    position: relative
    left: calc(50% - 60px)
    top: calc(50% - 60px)
    width: 120px
    height: 120px
    -webkit-border-radius: 50%
    -moz-border-radius: 50%
    border-radius: 50%
    border: 15px solid transparent
    border-top-color: #001968
    animation: .75s linear infinite spinner-border
    z-index: 1001
  .loader-message 
    display: block
    position: relative
    left: calc(50% - 47px)
    top: calc(50% - 53px)
    z-index: 1002
    color: #FFFFFF
    font-weight: bold
    font-size: 16px
    animation: .85s alternate infinite fadeIn

@keyframes fadeIn 
  from
    opacity: 0 

</style>