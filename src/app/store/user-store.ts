import { signal } from "@angular/core";
import { User } from "../types/user";

export class UserStore{
    users = signal<User[]>([]);

    addUser(user:User) {
        user.id = this.users().length.toString();
        this.users.update((users) => {
            return [...users, user]
        });
    }

    updateUser(user:User) {
        this.users.update((users) => {
            return users.map((u) => {
                if(u.id === user.id) {
                    return user;
                }
                return u;
            });
        });
    }

    deleteUser(user:User) {
        this.users.update((users) => {
            return users.filter(u => u.id != user.id);
        });
    }

}