# ==========================================
# INTERPOLATION SEARCH
# ==========================================

def interpolation_search(arr, target):

    low = 0
    high = len(arr) - 1

    steps = []
    comparisons = 0

    while (
        low <= high
        and target >= arr[low]
        and target <= arr[high]
    ):

        comparisons += 1

        # Avoid division by zero
        if arr[high] == arr[low]:

            if arr[low] == target:

                steps.append({

                    "low": low,
                    "high": high,
                    "position": low,
                    "value": arr[low],
                    "formula": f"Array[{low}] = {arr[low]}",
                    "message": "Target Found"

                })

                return {

                    "found": True,
                    "index": low,
                    "comparisons": comparisons,
                    "steps": steps

                }

            break

        position = low + int(

            ((target - arr[low]) * (high - low))
            /
            (arr[high] - arr[low])

        )

        formula = (
            f"Position = {low} + "
            f"(({target} - {arr[low]}) × ({high} - {low})) "
            f"/ ({arr[high]} - {arr[low]})\n"
            f"= {position}"
        )

        step = {

            "low": low,
            "high": high,
            "position": position,
            "value": arr[position],
            "formula": formula

        }

        if arr[position] == target:

            step["message"] = "Target Found"

            steps.append(step)

            return {

                "found": True,
                "index": position,
                "comparisons": comparisons,
                "steps": steps

            }

        elif arr[position] < target:

            step["message"] = (
                f"{arr[position]} < {target}. "
                "Move Low to Position + 1."
            )

            steps.append(step)

            low = position + 1

        else:

            step["message"] = (
                f"{arr[position]} > {target}. "
                "Move High to Position - 1."
            )

            steps.append(step)

            high = position - 1

    return {

        "found": False,
        "index": -1,
        "comparisons": comparisons,
        "steps": steps

    }


# ==========================================
# BINARY SEARCH
# ==========================================

def binary_search(arr, target):

    low = 0
    high = len(arr) - 1

    steps = []
    comparisons = 0

    while low <= high:

        comparisons += 1

        mid = (low + high) // 2

        step = {

            "low": low,
            "high": high,
            "mid": mid,
            "value": arr[mid]

        }

        if arr[mid] == target:

            step["message"] = "Target Found"

            steps.append(step)

            return {

                "found": True,
                "index": mid,
                "comparisons": comparisons,
                "steps": steps

            }

        elif arr[mid] < target:

            step["message"] = (
                f"{arr[mid]} < {target}. "
                "Search Right Half."
            )

            steps.append(step)

            low = mid + 1

        else:

            step["message"] = (
                f"{arr[mid]} > {target}. "
                "Search Left Half."
            )

            steps.append(step)

            high = mid - 1

    return {

        "found": False,
        "index": -1,
        "comparisons": comparisons,
        "steps": steps

    }


# ==========================================
# COMPARE BOTH ALGORITHMS
# ==========================================

def compare_algorithms(arr, target):

    interpolation = interpolation_search(arr, target)

    binary = binary_search(arr, target)

    return {

        "interpolation": interpolation,
        "binary": binary

    }