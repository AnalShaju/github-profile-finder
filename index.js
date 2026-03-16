const searchNameEI = document.getElementById("usernameInput")
const searchBtnEI = document.getElementById("searchBtn")
const avatarEI = document.getElementById("avatar")
const nameEI = document.getElementById("name")
const usernameEI = document.getElementById("username")
const bioEI = document.getElementById("bio")
const reposEI = document.getElementById("repos")
const followersEI = document.getElementById("followers")
const followingEI = document.getElementById("following")
const divEI = document.getElementById("profile")
    
async function fetchUser(user){
        try {
            const url = `https://api.github.com/users/${user}`
            const res = await fetch(url)
            if(!res.ok){
                throw new Error("User Not found")
            }
            const data = await res.json()
            const name = data.name
            nameEI.textContent = name

            const bio = data.bio
            bioEI.textContent = bio

            const repos = data.public_repos
            reposEI.textContent = repos

            const followers = data.followers
            followersEI.textContent = followers

             const following = data.following
            followingEI.textContent = following

                const avatar = data.avatar_url
                avatarEI.src = avatar
            divEI.style.display = "block"
        } catch (error) {
            console.log(error)
        }
}
searchBtnEI.addEventListener('click', function(){
    const searchInput = searchNameEI.value
    fetchUser(searchInput)
})    


// async function fetchUser(user) {
//   try {
//     const url = `https://api.allorigins.win/get?url=${encodeURIComponent(`https://api.github.com/users/${user}`)}`
    
//     const res = await fetch(url)

//     if(!res.ok) {
//       throw new Error("User not found!")
//     }

//     const data = await res.json()
//     const profile = JSON.parse(data.contents) // unwrap

//     nameEI.textContent      = profile.name
//     usernameEI.textContent  = "@" + profile.login
//     bioEI.textContent       = profile.bio
//     reposEI.textContent     = profile.public_repos
//     followersEI.textContent = profile.followers
//     followingEI.textContent = profile.following
//     avatarEI.src            = profile.avatar_url

//     divEI.style.display = "block"

//   } catch(error) {
//     console.log("Error:", error)
//   }
// }
// searchBtnEI.addEventListener('click', function(){
//     const searchInput = searchNameEI.value
//     fetchUser(searchInput)
// })    
