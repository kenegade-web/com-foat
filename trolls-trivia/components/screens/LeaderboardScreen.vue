<template>
    <div v-bind:class="{ hidden: bgHide }"  class="animated slideInDown relative flex-wrap flex h-full lg:-mt-20 mx-auto w-full bg-cover px-6 lg:bg-contain bg-center bg-no-repeat lg:py-12 pb-12 " >
        
        <div class="mx-auto h-full w-full flex flex-wrap">

            <div class="lg:text-2xl mt-4 mx-auto px-4 py-6 rounded-lg text-1xl text-center text-white w-11/12" style="background: linear-gradient(63.21deg, #746EA4 40.48%, #AAA4D5 100%);">
                
                <div class="w-full relative">
                    <img class="mx-auto lg:w-2/4 w-1/3" src="/imgs/games/trivia/title.png">
                    <img class="absolute top-0 lg:hidden" style="max-width: 125px;pointer-events: none;left: -69px;top: -52px;" src="/imgs/games/trivia/trolls/1.png" />
                    <img class="absolute top-0 lg:hidden" style="max-width: 116px;pointer-events: none;right: -70px;top: -41px;" src="/imgs/games/trivia/trolls/2.png" />
                </div>
                 <div  class="text-left my-4 px-10 leading-none border-b border-white text-white flex justify-around pt-2 pb-1 font-medium">
                <img class="absolute top-0 lg:flex z-20 hidden" style="max-width: 300px; pointer-events:none; left: -16%; top: 70%; transform: translateY(-50%);" src="/imgs/games/trivia/trolls/1.png" />
                <img class="absolute top-0 lg:flex z-20 hidden" style="max-width: 300px; pointer-events:none; right: -19%; top: 68%; transform: translateY(-50%);" src="/imgs/games/trivia/trolls/2.png" />
                    <div class="w-1/6 pt-1 pb-1 text-left">
                        #
                    </div>
                    <div class="w-1/3 pt-1 pb-1 ">
                       Name
                    </div>
                    <div class="w-1/3 pt-1 pb-1">
                        Position
                    </div>
                    <div v-if="currentUserScore[1][1]['score'] != null" class="w-1/6 pt-1 pb-1 pl-20">
                        Points
                    </div>
                </div>
                <div class="text-left my-4 px-10 leading-none minion-bg-blue text-white flex justify-around pt-2 pb-1">
                    <div class="w-1/6 pt-1 pb-1 text-left">
                        {{ currentUserScore[0] }}
                    </div>
                    <div class="w-1/3 pt-1 pb-1 ">
                        {{ currentUser.first_name }} {{ currentUser.last_name.substring(0,1) }}.
                    </div>
                    <div class="w-1/3 pt-1 pb-1">
                        {{ currentUser.region }} 
                    </div>
                    <div v-if="currentUserScore[1][1]['score'] != null" class="w-1/6 pt-1 pb-1 pl-20">
                        {{ currentUserScore[1][1]['score'] }}
                    </div>
                </div>

                <div class="w-full overflow-x-hidden" style="height:51vh;">
                    <div class=" text-left px-10 leading-none bg-teal-500 text-white flex justify-around pt-2 pb-1">
                        <div class="w-1/6 pt-1 pb-1 text-left">1</div>
                        <div v-if="sortedLeaderboard[0] != null" class="w-1/3 pt-1 pb-1 ">
                            {{ sortedLeaderboard[0][1]['user'][0]['first_name'] }} {{ sortedLeaderboard[0][1]['user'][0]['last_name'].substring(0,1) }}.
                        </div>
                        <div v-if="sortedLeaderboard[0] != null" class="w-1/3 pt-1 pb-1" >
                            {{ sortedLeaderboard[0][1]['user'][0]['region'] }}
                        </div>
                        <div v-if="sortedLeaderboard[0] != null" class="w-1/6 pt-1 pb-1 pl-20">
                            {{ sortedLeaderboard[0][1]['score'] }}
                        </div>
                    </div>

                    <div v-for="(item, index) in sortedLeaderboard.slice(1)" :key="index" :style="[ ((index) % 2) ? {'background-color': '#ffffff1a'} : {'background-color': '#ffffff30'}]" style="" class="text-white text-left px-10 leading-none minion-bg-blue text-white flex justify-around pt-2 pb-1">
                            <div class="w-1/6 pt-1 pb-1 text-left">{{ index + 2 }}</div>
                            <div class="w-1/3 pt-1 pb-1 ">
                                {{ item[1]['user'][0]['first_name'] }} {{ item[1]['user'][0]['last_name'].substring(0,1) }}.
                            </div>
                            <div class="w-1/3 pt-1 pb-1">
                                {{ item[1]['user'][0]['region'] }}
                            </div>
                            <div class="w-1/6 pt-1 pb-1 pl-20">
                                {{ item[1]['score'] }}
                            </div>
                    </div>

                </div>
            </div>
        </div>
    
    </div> 
</template>

<script>

    import {mapState} from 'vuex';
    import {mapGetters} from 'vuex';

    export default {
        props:{
            currentUser:Object,
            activityCode:Number,
            periodId:Number
        },
        mounted() {
            const leaderboardUrl = '/leaderboard/'+this.activityCode+"/"+this.periodId;
            this.$store.dispatch('getCurrentLeaderboard', leaderboardUrl );
        },
        data(){
            return{
                isActive: false,
                tempLeader:[],
                bgHide: true
            }
        },
        methods:{
            changeState(newState){
                this.$parent.changeState(newState);
            },
        },
        computed:{
            ...mapState(['currentLeaderboard']),
            ...mapGetters(['currentLeaderboard']),
            sortedLeaderboard(){
                if(this.currentLeaderboard){
                    return Object.entries(this.currentLeaderboard).sort((a, b) => {
                        return  b[1]['score'] - a[1]['score']
                    })

                } else {
                    setTimeout(function(){
                        return Object.entries(this.currentLeaderboard).sort((a, b) => {
                            return  b[1]['score'] - a[1]['score']
                        })
                    }, 500)
                }
            },
            currentUserScore(){

                var defaultUser = [ '-', [ "---", { "id": 2, "period_id": 501, "user_id": 1000001, "activity_code": "200501", "score": '0', "result": "PASS", "time": null, "user": [ { "id": 1000001, "email": "test@test.com", "ntid": 'NTID', "first_name": "", "last_name": "", "division": "TEST-DIVISION", "region": "TEST-REGION", "emp_group": "TEST-GROUP", "avatar": "Gen100000"} ] } ] ];
                //check if data has been populated yet
                if(this.sortedLeaderboard[0] == null){

                    //dummy data for fallback
                    return defaultUser;

                }else{

                    //search and return the desired user
                    for(var i = 0; i < this.sortedLeaderboard.length; i++){
                        if(this.sortedLeaderboard[i][1]['user_id'] == this.currentUser.id){
                            return [i+1, this.sortedLeaderboard[i] ];
                        }
                    }
                }

                //dummy data for fallback
                return defaultUser;


            },
        }
    }
</script>
