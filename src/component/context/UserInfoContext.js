import { createContext } from 'react'

class UserInfo {
    constructor(userid, username, usertag, email, verified, enabled, createdAt, followers, profileImage) {
        this.userid = userid();
        this.username = username();
        this.usertag = usertag();
        this.email = email();
        this.verified = verified();
        this.enabled = enabled();
        this.createdAt = createdAt();
        this.followers = followers();
        this.profileImage = profileImage();
    }
}
const UserInfoContext = createContext(undefined);
export { UserInfoContext }
