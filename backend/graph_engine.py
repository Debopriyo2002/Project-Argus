import networkx as nx


def build_graph(users):

    G = nx.Graph()

    for _, row in users.iterrows():

        user = row["user_id"]

        systems = str(
            row["systems_access"]
        ).split("|")

        G.add_node(
            user,
            type="user"
        )

        for system in systems:

            G.add_node(
                system,
                type="system"
            )

            G.add_edge(
                user,
                system
            )

    return G
def blast_radius_score(
    graph,
    user_id
):

    return len(
        list(
            graph.neighbors(user_id)
        )
    )