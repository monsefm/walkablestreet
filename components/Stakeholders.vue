<template>
  <b-row class="stakeholders-row">
    <!-- <b-col class="stakeholders-col col-12 col-md-4">
      <b-img class="alstom" src="@/assets/images/alstom.2.png"/>
    </b-col>
    <b-col class="stakeholders-col col-12 col-md-4">
      <b-img class="walk21" src="@/assets/images/walk21.2.png"/>
    </b-col> -->
    <b-col class="stakeholders-col col-12">
      <b-img class="cedeus" src="@/assets/images/cedeus.svg"/>
    </b-col>
  </b-row> 
</template>

<style lang="sass">
.stakeholders-row
  width: 100%
  display: flex
  flex-wrap: wrap  
  .stakeholders-col
    align-self: center
    padding: 0
    margin-bottom: 1rem 
  .alstom
    width: 90%
    min-height: 35px
    height: 7vh
    max-height: 45px
    object-fit: contain
  .walk21
    width: 90%
    min-height: 35px
    height: 8vh
    max-height: 55px
    object-fit: contain
    text-align: center
  .cedeus
    width: 90%
    min-height: 35px
    height: 12vh
    max-height: 70px
    text-align: end
    object-fit: contain
</style>