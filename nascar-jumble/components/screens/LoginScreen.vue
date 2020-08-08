<template>
        <div v-bind:class="{ hidden: !isActive }" class="row justify-content-center">
            <div class="relative flex w-2/4 h-50  mx-auto mt-48 border-4" style="min-width: 900px; height: 460px; border-color: #a79f8b; background-image:url('/imgs/board-texture.jpg')">
                <div class="mx-auto absolute w-full">
                    <img class="mx-auto -mt-32" src="/imgs/titles/home.jpg" />
                </div>
               <div class=" w-3/12 h-full">
                    <img class="mx-auto bottom-0 absolute w-2/3 -mb-32 -ml-56 z-40 pointer-events-none" src="/imgs/carrie/home.png" />
                </div>
                 <div class="w-9/12 h-full p-12" v-if="userFound" >
                   <div class="w-full h-full px-12 pt-4 shadow" style="background: #B6AD9B;">
                        
                         <div class="mt-32 px-8 block text-black text-3xl leading-normal mb-5">
                            <span class="block font-bold mt-8 text-5xl text-center text-gray-900">Welcome Back, {{ this.firstName }}.</span>
                             Solve 5 puzzles for your shot at the Grand Prize. If you’ve already entered to win both prizes, you can still play for your spot on the Wall of Fame. Good luck!
                         </div>
                        
                        <div class="flex justify-center">
                            <div @click="changeState('instructions')" class="select-none bg-red-800 mx-2 pt-6 pb-5 text-3xl text-center w-1/3 cursor-pointer hover:bg-red-700">
                                CONTINUE
                            </div>
                        </div>
                          <div @click="changeState('intro')" class=" mt-12 select-none cursor-pointer pt-8 text-2xl text-center text-gray-800 underline">
                            GO BACK
                        </div>
                        
                    </div>
                </div>
                <div class="w-9/12 h-full p-12" v-else-if="noUser" >
                    <div class="w-full h-full px-12 pt-4 shadow" style="background: #B6AD9B;">
                        
                         <div class="mt-4 px-8 block text-black text-3xl leading-normal mb-5">
                         <span class="block font-bold mt-8 text-5xl text-center text-red-800">Email Not Found</span>
                           You must have played the game and entered to win once before to qualify for the Grand Prize. Enter to win <span v-if="$parent.client == 'comcast'">a Ring Video Doorbell 2!</span><span v-if="$parent.client != 'comcast'">the $50 eGift Card.</span> Then return for your chance at the Grand Prize.
                            <div class="font-bold mt-4 flex">
                                <input ref="emailBox" class=" mx-auto px-3 pt-3 pb-2 text-3xl text-gray-800 font-semibold text-center w-3/4 mt-12" style="border-radius:3px; border: 2px solid #938e7a" type="text" name="email" placeholder="email@company.com">
                            </div>
                         </div>
                        
                        <div class="flex justify-center">
                            <div @click="checkUser()" class="select-none bg-red-800 mx-2 pt-6 pb-5 text-3xl text-center w-1/3 cursor-pointer hover:bg-red-700">
                                SUBMIT
                            </div>
                        </div>
                          <div @click="changeState('intro')" class=" mt-12 select-none cursor-pointer pt-8 text-2xl text-center text-gray-800 underline">
                            GO BACK
                        </div>
                        
                    </div>
                </div>
                 <div class="w-9/12 h-full p-12" v-else >
                    <div class="w-full h-full px-12 pt-4 shadow" style="background: #B6AD9B;">
                        <div class="mt-10 px-8 block text-black text-3xl leading-normal mb-5">
                            <span class="block font-bold text-5xl text-center text-gray-900">Returning Players</span>
                            Enter your email to play for your chance to win the $250 Grand Prize! You must have played the game and entered to win once before to qualify for the Grand Prize.
                            <br>
                            <div class="font-bold mt-4 flex">
                                <input ref="emailBox" class=" mx-auto px-3 pt-3 pb-2 text-3xl text-gray-800 font-semibold text-center w-3/4 mt-12" style="border-radius:3px; border: 2px solid #938e7a" type="text" name="email" placeholder="email@company.com">
                            </div>
                        </div>                       

                        <div class="flex justify-center">
                            <div @click="checkUser()" class="select-none bg-red-800 mx-2 pt-6 pb-5 text-3xl text-center w-1/3 cursor-pointer hover:bg-red-700">
                                SUBMIT
                            </div>
                        </div>
                          <div @click="changeState('intro')" class=" mt-12 select-none cursor-pointer pt-8 text-2xl text-center text-gray-800 underline">
                            GO BACK
                        </div>
                    </div>
                </div>
            </div>
        </div>
</template>

<script>
    export default {
        mounted() {
            console.log('Component mounted.')
        },
        data(){
            return{
                isActive: false,
                firstName: '',
                noUser: false,
                userFound: false,
            }
        },
        methods:{
            changeState(newState){
                this.$parent.changeState(newState);
            },
            checkUser(){
                var userEmail = this.$refs.emailBox.value;
               let thisObj = this;
                const url = '/lookup-user';
                axios.post(url, {
                    email: userEmail
                }).then(function (response) {
                    if(response.data.success){
                        thisObj.setUser(response.data);
                        thisObj.$parent.secondEntry = true;
                        thisObj.$refs.emailBox.value = '';
                    } else{
                        console.log(response)
                        thisObj.noUser = true;
                    }                    
                });
            },
            setUser(userData){
                console.log(userData.entry)
                 this.userFound = true;
                 this.$parent.user = userData.entry;
                 this.firstName = userData.entry.agentFirst;
            }
        }
    }
</script>
