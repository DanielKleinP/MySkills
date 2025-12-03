import { useEffect, useState } from "react";
import { FlatList, Platform, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "../components/Button";
import { SkillCard } from "../components/SkillCard";

interface SkillData {
    id: string
    name: string
}

export function Home() {

    const [newSkill, setNewSkill] = useState('')
    const [mySkills, setMySkills] = useState<SkillData[]>([])
    const [greetings, setGreetings] = useState('')


    useEffect(() => {
        const currentHour = new Date().getHours()
        //console.log(currentHour)
        if(currentHour < 12) {
            setGreetings('Good Morning!')
        }
        else if (currentHour >=12 && currentHour < 18) {
            setGreetings('Good Afternoon!')
        }
        else {
            setGreetings('Good Night!')
        }
    }, [])

    function handleAddNewSkill() {
        const data = {
            id: String(new Date().getTime()),
            name: newSkill
        }


        // setMySkills(oldState => [...oldState, data] )
        setMySkills([...mySkills, data])
    }

    function handleRemoveSkill (id: string) {
        setMySkills(oldState => oldState.filter(
            skill => skill.id !== id
        ))
    }

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>
                Welcome, Daniel
            </Text>
            <Text style={styles.greetings}>
                {greetings}
            </Text>

            <TextInput
                style={styles.input}
                placeholder="/Write new Skill"
                placeholderTextColor="#555"
                onChangeText={setNewSkill}
                
            />

            <Button title="Adicionar" onPress={handleAddNewSkill} activeOpacity={0.1} />

            <FlatList
            data={mySkills}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
                <SkillCard key={item.id} skill={item.name} 
                onPress={() => handleRemoveSkill(item.id)} activeOpacity={1}/> 
            )}
            />

            {/* <Text style={styles.textFooter}>{newSkill}</Text> */}
        </SafeAreaView>
    )
}

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121015',
        paddingHorizontal: 20,
        paddingVertical: 50
    },
    title: {
        color: '#fff',
        fontSize: 24,
        fontWeight: "bold"
    },
    greetings: {
        color: '#fff'
    },
    input: {
        backgroundColor: '#1f1e25',
        color: '#fff',
        fontSize: 18,
        padding: Platform.OS === 'ios' ? 15 : 10,
        marginTop: 20,
        borderRadius: 7
    },
    textFooter: {
        justifyContent: "flex-end",
        color: '#fff'
    }
})